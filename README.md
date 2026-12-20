# MEME CONTROL

A mobile-first 3D arcade game for Android, rendered with Three.js inside a native Android WebView.

## Gameplay

- Fixed cannon: tap a meme mob to lock on; the cannon automatically aims and fires.
- Catch loop: weaken a mob, stun it, then press **CATCH** to unlock its character.
- Neon Meme City arena with buildings, glowing signs, cover props, boundaries, spawn beacons and atmospheric lighting.
- Endless mode with escalating waves and a boss every fifth wave.
- Level mode with unlockable stages.
- Enemy classes: normal, fast, tank and boss. Each has different health, size, and movement speed.
- Enemies spawn beyond the near view, approach the base and damage its integrity if they get through.
- HUD: base HP, wave/level, score, coins, target health, pause and catch controls.
- Hit particles, catch particles, simple synthesized sound effects, target highlight and local save.
- Collection, high score and unlocked levels persist on the device.

## Project files

- `app/src/main/assets/index.html` — complete Three.js game: UI, city map, character models, enemy spawning, waves, targeting, projectiles, effects, save system and mobile HUD.
- `app/src/main/java/com/memecontrol/game/MainActivity.java` — fullscreen Android WebView wrapper.
- `app/src/main/AndroidManifest.xml` — app permissions and portrait activity.
- `.github/workflows/android.yml` — GitHub Actions debug APK build.

## Tune the game

At the top of the game script in `index.html`, edit the `CFG` object:

- `minSpawnDistance` / `maxSpawnDistance`: mob spawn distance from the cannon base.
- `maxMobs`: maximum simultaneous enemies.
- `baseSpawnInterval`: base delay between spawns (lower = harder).
- `fireInterval`: cannon firing interval (lower = stronger player).
- `playerMaxHp`: base integrity.
- `waveSize`: starting wave size.
- `bossEvery`: boss wave frequency.
- `mapHalfWidth`: horizontal movement limit.
- `baseZ`: cannon/base position along the arena.

Enemy speeds, health and reward values are in `spawnEnemy()`, `createCharacter()` and `catchTarget()`.

## Build Android APK

Every push to `main` triggers GitHub Actions.

1. Open the **Actions** tab.
2. Open the latest successful **Build MEME CONTROL APK** run.
3. Download the `meme-control-apk` artifact.
4. Extract the ZIP and install `app-debug.apk` on Android.

The game imports Three.js from jsDelivr, so an internet connection is required. The debug APK is for testing and is not a Play Store release.
