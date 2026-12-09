# Android 2.0.4: release and device checks

Candidate: `com.whitegloveitineraries.family`, 2.0.4, proposed version code 107 (verify availability in Play Console). [CI run](https://github.com/Enove-nyc/Whiteglove-Itineraries/actions/runs/48304216436): 491 automated tests passed, 3 skipped; debug APK built. The APK manifest confirms minimum API 24, target API 36, optional camera, autofocus and microphone, and a non-exported microphone service. Debug CI ran without the Firebase configuration. No device test, signed bundle, or Play upload has been completed.

## Before the signed build

- Retrieve the Android app configuration for the existing Firebase project `white-glove-itineraries` and package above. Store its base64 only as repository Actions secret `GOOGLE_SERVICES_JSON_B64`. Keep it out of source, chat, screenshots and logs. Run the signed workflow only after setup; verify the log confirms the expected project and package and the bundle passes the upload-certificate and permission checks.
- Configure a free, no-card LiveKit project and use isolated preview and synthetic trip data for verification. Keep website production unchanged. Never record calls or enable video as part of this candidate.
- Compare the signed bundle's per-device download size and Play's device catalog against 2.0.3 before rollout. The universal debug APK includes four ABIs and is not a Play download-size measurement. Do not exclude an ABI just to reduce artifact size.

## One release verification pass

Use a small phone, large phone, 10-inch tablet and Galaxy Z Fold folded and unfolded; portrait and landscape. Exercise English, Latin American Spanish and Hebrew, including RTL and larger text. Keep one layout for everyone with the same entry points; do not loosen trip or account data access.

| Entry point | Verify in the signed candidate |
| --- | --- |
| Trip | Sign in using supported methods. Verify pre-trip countdown, Today, weather and translated source credit, itinerary, directions/map with location allowed and denied, and reopening a saved trip offline. Rotate and unfold without losing position. |
| Messages | Discover after entering a trip. Send text, a photo and a voice note in a synthetic trip; verify attachments and playback. Verify absence of private messages when signed out or signed in to a different trip. |
| Wallet | Reach and open existing trip documents, tickets and other available wallet items. Verify the layout does not hide titles or actions at narrow widths. |
| You | Reach existing profile, units, appearance/display, language, notifications, privacy, offline, calendar, support with photo, and account controls. Use a disposable account for deletion. |
| Notifications bell | Open it from the shared layout. Verify message and trip-update pushes in all three languages. Check denied and re-enabled permissions, returning from a push, sign-out, and no delivery to the wrong trip or account. |
| Calls in Messages | Two test phones and phone-to-web preview; localized incoming notification, accept/decline, audio both ways, mute, background and return, hang up, denial and network loss. Ensure microphone indicator/ongoing notification ends on hang-up. Verify unavailable state with an isolated test condition, not by spending the month's quota. |

## Play Console submission checks

- Compare supported phones/tablets/foldables and check specific device exclusions. Record pass/fail evidence for every row above. Resolve any known bug before submission; verify signed build in the same matrix rather than treating the debug APK as evidence.
- [Foreground service declaration](https://support.google.com/googleplay/android-developer/answer/13392821): prepare the microphone use case and video showing a user joining a call, continuing after leaving the app, the ongoing notification, and ending the call. Describe why keeping the microphone active is necessary only while the call is connected.
- [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469): review audio and identifiers against actual routing and the provider's treatment; distinguish live audio from existing saved voice notes. Confirm whether live audio qualifies as ephemeral before answering. No new camera/video call use in this release. Submit no unverified answers.
- Verify version code availability, device catalog comparison, and track status. Submit to internal and open tracks only after the real-device checks. No public production release without separate approval. Website stays preview-only.

## Draft Play release notes

Use only after the features below pass and are enabled in the submitted build.

**English (en-US)**  
Find your trip, messages, wallet, and settings in four tabs. Get notifications for new messages and trip updates, and make voice calls from your trip chat. The weather credit now follows your language settings.

**Español (es-419)**  
Encuentra tu viaje, mensajes, billetera y configuración en cuatro pestañas. Recibe notificaciones de mensajes nuevos y cambios en el viaje, y haz llamadas de voz desde el chat del viaje. La fuente del pronóstico ahora aparece en el idioma que elegiste.

**עברית (iw-IL)**  
הטיול, ההודעות, הארנק וההגדרות מסודרים בארבע לשוניות. אפשר לקבל התראות על הודעות חדשות ועדכונים בטיול ולבצע שיחות קוליות מתוך הצ׳אט של הטיול. כעת גם שם מקור התחזית מוצג בשפה שבחרתם.
