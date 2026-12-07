# Native itineraries changelog

## 1.0.2 — open testing shell (versionCode 3)

`app/beta-1.0.2`, based on `app/brand-polish`. **versionCode 3 / versionName 1.0.2.** This is not a Play upload, and it does not merge into `codex/family-trip-play-store`.

### Beta badge
- Small native BETA pill on the WebView: navy `#15204A` text, cream `#F7F4EE` fill, brass `#C6A15B` outline, system sans.
- Drawn in the top-start safe-area padding (the header's top padding, plus any start-side cutout inset) so it does not cover the back button, the alerts control, or the tab bar.
- Does not take touches; they pass through to the WebView.
- Launcher name stays "White Glove Itineraries".
- WebView user agent appends `WhiteGloveItineraries/1.0.2 (family; beta)`.

### Permissions (BUG-014)
- Removed `CAMERA` and `MODIFY_AUDIO_SETTINGS`, and the unused camera hardware feature. Camera is unused; wallet photos use the system file picker.
- `RECORD_AUDIO` stays in the manifest. It is not requested at launch. The shell asks for it only when the page calls `getUserMedia({ audio: true })` for a trip-chat voice note, and only audio capture is granted.
- Location permissions stay in the manifest and are still requested only when the page calls `navigator.geolocation`. They are not requested at launch.

## Brand polish (1.0.1, versionCode 2)

Visual-only update on `app/brand-polish`. That change left **versionCode 2 / versionName 1.0.1**. The 1.0.2 section above is the later version bump.

### Icons
- Adaptive icon background is brand brass `#C6A15B` (was `#B78A4A`).
- Replaced the leftover Capacitor teal (`#26A69A`) `drawable/ic_launcher_background` grid with a solid brass plate.
- Regenerated all launcher densities (legacy, round, and adaptive foreground) from the website `logo-hand-navy.png` mark, recolored to navy `#15204A`, with the mark kept inside the adaptive safe zone. Look: navy hand-and-compass on brass.

### Splash
- `capacitor.config.json` (and the local `www` placeholder) background is `#15204A` (was `#14213d`).
- Regenerated portrait and landscape splash drawables: navy field, centered brass mark.
- Added `drawable/ic_splash_logo.png` and wired `Theme.SplashScreen` (`windowSplashScreenBackground`, `windowSplashScreenAnimatedIcon`, `postSplashScreenTheme`). `MainActivity` calls `SplashScreen.installSplashScreen` before `super.onCreate`.

### System bars
- Status and navigation bar color is cream `#F7F4EE` (was `#F7F5F0`), still with light-bar / dark icons. Navy on this cream is about 14.3:1.

### Other
- Added `res/values/colors.xml` for the brand tokens and for the pre-existing `colorPrimary` / `colorPrimaryDark` / `colorAccent` references in `styles.xml`, which had no color resource file.
