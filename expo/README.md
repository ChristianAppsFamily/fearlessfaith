# Fearless Faith (Expo / iOS)

## Local path (saved on this Mac)

`/Users/longmorebiz/Desktop/ChristianAppEmpire/fearlessfaith-main`

## Open in Xcode (device testing)

1. Install dependencies:

```bash
cd /Users/longmorebiz/Desktop/ChristianAppEmpire/fearlessfaith-main/expo
npm install
npx expo prebuild --platform ios
cd ios && pod install && cd ..
```

2. Open the workspace (not the `.xcodeproj`):

`/Users/longmorebiz/Desktop/ChristianAppEmpire/fearlessfaith-main/expo/ios/FearlessFaith.xcworkspace`

3. Select your iPhone as the run destination, set your Team under Signing & Capabilities, then **Product → Run**.

## Test ads

`constants/ads.ts` sets `USE_TEST_ADS = true` for Xcode test builds. Set to `false` only for App Store production submission.

## Privacy policy (GitHub Pages)

**Assets:** App icon = `assets/images/icon.png`. Full-screen splash = `assets/images/splash.png` (not the app icon).

**iOS launch screen** uses `FFLaunchScreen.storyboard` (renamed from `SplashScreen` to force iOS to drop cached launch snapshots). Images: `ios/FearlessFaith/Images.xcassets/SplashScreenLegacy.imageset/`.

After splash changes: bump build number, **delete the app** from your device, **Clean Build Folder**, rebuild.

Publish `docs/privacy-policy.html` from this repo as GitHub Pages. In-app URL:

`https://christianappsfamily.github.io/fearlessfaith/privacy-policy.html`

## Pro IAP

Create non-consumable product in App Store Connect:

`com.christianappempire.fearlessfaith.removeads` ($4.99)
