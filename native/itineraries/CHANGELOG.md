# Native itineraries changelog

## Unreleased — brand polish (local, not versioned for Play)

Visual-only update on `app/brand-polish`. **versionCode stays 2 / versionName 1.0.1.** A Play upload would need a new versionCode (3) and a bump such as 1.0.2; this change does not bump them.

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
