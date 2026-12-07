package com.whitegloveitineraries.family;

import android.graphics.drawable.GradientDrawable;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.TextView;

import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.getcapacitor.BridgeActivity;

/**
 * A small native BETA pill drawn over the WebView.
 *
 * It sits in the top-start safe-area padding: the companion header's top
 * padding (18 CSS px) is empty, and the back button and alerts control start
 * below it. The tab bar is at the bottom. Touches are not taken, so a tap on
 * the pill reaches the WebView underneath.
 */
final class BetaBadge {
    /** Companion header top padding. Controls start on the next pixel. */
    private static final int HEADER_TOP_PADDING_DP = 18;
    private static final int START_GUTTER_DP = 8;

    static void attach(BridgeActivity activity) {
        Pill badge = new Pill(activity);
        badge.setId(R.id.beta_badge);
        badge.setText(R.string.beta_badge);
        badge.setTextColor(activity.getColor(R.color.wg_navy));
        badge.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 9);
        badge.setTypeface(android.graphics.Typeface.SANS_SERIF);
        badge.setLetterSpacing(0.08f);
        badge.setIncludeFontPadding(false);
        badge.setGravity(Gravity.CENTER);
        int padH = dp(activity, 5);
        int padV = dp(activity, 1);
        badge.setPadding(padH, padV, padH, padV);
        badge.setClickable(false);
        badge.setLongClickable(false);
        badge.setFocusable(false);
        badge.setFocusableInTouchMode(false);
        badge.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);

        GradientDrawable background = new GradientDrawable();
        background.setColor(activity.getColor(R.color.wg_cream));
        background.setStroke(Math.max(1, dp(activity, 1)), activity.getColor(R.color.wg_brass));
        background.setCornerRadius(dp(activity, 20));
        badge.setBackground(background);

        FrameLayout.LayoutParams layout = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT,
                FrameLayout.LayoutParams.WRAP_CONTENT);
        layout.gravity = Gravity.TOP | Gravity.START;
        activity.addContentView(badge, layout);

        ViewCompat.setOnApplyWindowInsetsListener(badge, (view, insets) -> {
            place((TextView) view, insets);
            return insets;
        });
        ViewCompat.requestApplyInsets(badge);
    }

    /**
     * Top margin that keeps a pill of {@code pillHeightPx} inside the header
     * padding, strictly above the back button and the alerts control.
     */
    static int topMarginPx(int pillHeightPx, int headerPaddingPx) {
        if (pillHeightPx <= 0 || headerPaddingPx <= pillHeightPx) return 0;
        return (headerPaddingPx - pillHeightPx) / 2;
    }

    static int startMarginPx(int startInsetPx, int gutterPx) {
        return Math.max(0, startInsetPx) + Math.max(0, gutterPx);
    }

    private static void place(TextView badge, WindowInsetsCompat insets) {
        int band = dp(badge, HEADER_TOP_PADDING_DP);
        fitInside(badge, band);
        int startInset = 0;
        if (insets != null) {
            Insets bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            boolean rtl = badge.getLayoutDirection() == View.LAYOUT_DIRECTION_RTL;
            // Physical left/right. marginStart is the leading edge, so a
            // cutout on that edge is the one that would clip the pill.
            startInset = rtl ? bars.right : bars.left;
        }
        FrameLayout.LayoutParams layout = (FrameLayout.LayoutParams) badge.getLayoutParams();
        layout.topMargin = topMarginPx(badge.getMeasuredHeight(), band);
        layout.setMarginStart(startMarginPx(startInset, dp(badge, START_GUTTER_DP)));
        badge.setLayoutParams(layout);
    }

    /** Shrink the label if it would reach the back button or the alerts control. */
    private static void fitInside(TextView badge, int bandPx) {
        int width = View.MeasureSpec.makeMeasureSpec(0, View.MeasureSpec.UNSPECIFIED);
        int height = View.MeasureSpec.makeMeasureSpec(0, View.MeasureSpec.UNSPECIFIED);
        badge.measure(width, height);
        int measured = badge.getMeasuredHeight();
        int limit = bandPx - dp(badge, 2);
        if (measured <= 0 || limit <= 0 || measured < bandPx) return;
        float next = badge.getTextSize() * limit / (float) measured;
        if (next <= 0 || next >= badge.getTextSize()) return;
        badge.setTextSize(TypedValue.COMPLEX_UNIT_PX, next);
        badge.measure(width, height);
    }

    private static int dp(View view, int value) {
        return Math.round(value * view.getResources().getDisplayMetrics().density);
    }

    private static int dp(BridgeActivity activity, int value) {
        return Math.round(value * activity.getResources().getDisplayMetrics().density);
    }

    /** A label that never accepts a touch, so the WebView receives it. */
    private static final class Pill extends TextView {
        Pill(BridgeActivity activity) {
            super(activity);
        }

        @Override
        public boolean onTouchEvent(MotionEvent event) {
            return false;
        }

        @Override
        public boolean performClick() {
            return false;
        }
    }
}
