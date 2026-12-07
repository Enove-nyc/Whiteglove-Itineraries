# 1.0.2 open-testing shell — signed AAB, no Play publish

Documentation only. Nothing in this branch uploads to Google Play.

This branch is `app/beta-1.0.2`, cut from `app/brand-polish` (`4ed74543`). It is a pull request into `app/brand-polish`. It is not a merge into `codex/family-trip-play-store`, and it is not a tag.

The shell is versionCode **3**, versionName **1.0.2** (`com.whitegloveitineraries.family`).

## What this build is

- A native BETA pill in the WebView’s top-start safe-area padding. Touches pass through. The launcher name is unchanged.
- User agent token: `WhiteGloveItineraries/1.0.2 (family; beta)`.
- BUG-014: no camera permission, no microphone or location prompt at first launch. The microphone is requested only for a trip-chat voice note (`getUserMedia({ audio: true })`). Location is requested only when the page calls `navigator.geolocation`.

## Signed AAB without publishing

`.github/workflows/native-itineraries.yml` can build a signed release AAB (the `itineraries-release-aab` artifact) when the upload-key secrets are present. The Play **internal** publish job in that workflow runs only on `codex/family-trip-play-store`. The Open testing step runs only inside that job, and only when the commit message contains `[play-open-beta]`.

So a signed AAB of this version, if one is built later, stays an artifact unless that family-branch publish job runs. This change does not run the workflow, does not dispatch it, and does not put `[play-open-beta]` on a commit. Do not tag `family-play-internal-*`. Do not merge this branch into `codex/family-trip-play-store`. versionCode 3 is not being uploaded.

Asset links and the website are unchanged.

## Check on a device

Install the debug APK. The BETA pill should sit in the top-start padding and leave the back button, the alerts control, and the tab bar uncovered, and a tap on the pill should reach the page. First launch should not ask for the microphone, camera, or location. The microphone prompt should appear only from a voice note, and location only from share-location. The itinerary, chat, and wallet should still load.
