package com.whitegloveitineraries.family;

import android.Manifest;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.webkit.PermissionRequest;
import android.webkit.WebView;

import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.core.splashscreen.SplashScreen;

import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;

public class MainActivity extends BridgeActivity {
    private static final int REQUEST_RECORD_AUDIO = 4711;
    private static final String AUDIO_CAPTURE = PermissionRequest.RESOURCE_AUDIO_CAPTURE;

    AppStartupGuard startup;
    private PermissionRequest pendingCapture;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);
        appendBetaUserAgent();
        installCaptureClient();
        startup = AppStartupGuard.attach(this, "https://www.whitegloveitineraries.com/app", "White Glove Itineraries");
        BetaBadge.attach(this);
        // BUG-014: do not ask for the microphone, camera, or location here.
        // Camera is unused (wallet photos use the system file picker).
        // The microphone is requested only when the page calls
        // getUserMedia({ audio: true }). Location stays on navigator.geolocation,
        // which Capacitor prompts for when that call happens.
    }

    /**
     * Capacitor's default WebChromeClient asks for MODIFY_AUDIO_SETTINGS and
     * CAMERA alongside the microphone, and grants video capture with audio.
     * This shell has neither of those permissions. Grant audio only, and only
     * after RECORD_AUDIO is actually allowed. Subclassing keeps the file
     * chooser Capacitor provides for photos and documents.
     *
     * Installed here, not in onStart: the client registers an activity-result
     * launcher, which has to happen before the activity is started.
     */
    private void installCaptureClient() {
        final Bridge bridge = getBridge();
        if (bridge == null || bridge.getWebView() == null) return;
        bridge.getWebView().setWebChromeClient(new BridgeWebChromeClient(bridge) {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> handleCaptureRequest(request));
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode != REQUEST_RECORD_AUDIO) return;
        PermissionRequest request = pendingCapture;
        pendingCapture = null;
        if (request == null) return;
        boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
        finishCapture(request, granted);
    }

    private void handleCaptureRequest(PermissionRequest request) {
        if (request == null || !wantsAudio(request)) {
            if (request != null) finishCapture(request, false);
            return;
        }
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
            finishCapture(request, true);
            return;
        }
        if (pendingCapture != null) finishCapture(pendingCapture, false);
        pendingCapture = request;
        ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.RECORD_AUDIO}, REQUEST_RECORD_AUDIO);
    }

    private static boolean wantsAudio(PermissionRequest request) {
        String[] resources = request.getResources();
        if (resources == null) return false;
        for (String resource : resources) {
            if (AUDIO_CAPTURE.equals(resource)) return true;
        }
        return false;
    }

    private void finishCapture(PermissionRequest request, boolean allowAudio) {
        try {
            if (allowAudio) request.grant(new String[]{AUDIO_CAPTURE});
            else request.deny();
        } catch (IllegalStateException ignored) {
            // The WebView already finished this request.
        }
    }

    private void appendBetaUserAgent() {
        Bridge bridge = getBridge();
        if (bridge == null || bridge.getWebView() == null) return;
        WebView webView = bridge.getWebView();
        String token = getString(R.string.webview_user_agent_token);
        String current = webView.getSettings().getUserAgentString();
        if (current == null) current = "";
        if (current.contains(token)) return;
        webView.getSettings().setUserAgentString(current.isEmpty() ? token : current + " " + token);
    }

    @Override
    public void onDestroy() {
        if (pendingCapture != null) {
            finishCapture(pendingCapture, false);
            pendingCapture = null;
        }
        if (startup != null) startup.destroy();
        super.onDestroy();
    }
}
