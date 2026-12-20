# MEME CONTROL

A mobile-first 3D arcade prototype wrapped in a native Android WebView.

## Game
- Main menu: Play and Unlocked Characters
- Play: Endless and Levels
- Tap a character in the arena to select it; the stationary cannon aims and fires automatically
- Hit a target until it is stunned, then press Catch to unlock it
- Collection and progress are stored locally on the device

## Build an Android APK
The GitHub Actions workflow builds a debug APK automatically after a push to `main`.

1. Open the **Actions** tab.
2. Select **Build MEME CONTROL APK**.
3. Open the latest successful run and download the `meme-control-apk` artifact.
4. Extract `app-debug.apk` from the downloaded ZIP and install it on Android.

The game loads Three.js from jsDelivr, so an internet connection is required to start the 3D game. The first build is an unsigned debug APK for testing, not a Play Store release.
