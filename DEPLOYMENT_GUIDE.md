# 📱 Lumina - App Store Deployment Guide

## Table of Contents
1. [Deployment Options](#deployment-options)
2. [Android (Google Play Store)](#android-google-play-store)
3. [iOS (Apple App Store)](#ios-apple-app-store)
4. [Alternative Stores](#alternative-stores)
5. [PWA Distribution](#pwa-distribution)

---

## Deployment Options

| Platform | Requirements | Cost | Time to Deploy |
|----------|-------------|------|----------------|
| Google Play Store | Android Studio, $25 one-time | $25 | 1-3 days review |
| Apple App Store | Mac + Xcode, $99/year | $99/year | 1-7 days review |
| Amazon Appstore | Free | Free | 1-3 days review |
| Samsung Galaxy Store | Free | Free | 1-5 days review |
| Microsoft Store (PWA) | Free | Free | 1-3 days review |
| Direct APK Distribution | Free | Free | Immediate |

---

## Android (Google Play Store)

### Prerequisites
1. **Android Studio** - Download from https://developer.android.com/studio
2. **Google Play Developer Account** - $25 one-time fee at https://play.google.com/console
3. **JDK 17+** - Usually bundled with Android Studio

### Step 1: Open Project in Android Studio
```bash
# From project root
npm run cap:android
```
This opens the Android project in Android Studio.

### Step 2: Configure App Signing

1. In Android Studio: **Build → Generate Signed Bundle/APK**
2. Select **Android App Bundle** (AAB) - Required for Play Store
3. Click **Create new keystore**:
   - **Keystore path**: `android/app/lumina-release.jks`
   - **Password**: (Choose a strong password - SAVE THIS!)
   - **Alias**: `lumina`
   - **Validity**: 25+ years
   - **Name**: Your Name
   - **Organization**: Your Company
   - **Country**: US (or your country code)

⚠️ **IMPORTANT**: Back up your keystore file! If lost, you cannot update your app!

### Step 3: Build Release AAB
1. Select **release** build variant
2. Click **Finish**
3. Find your AAB at: `android/app/release/app-release.aab`

### Step 4: Create Play Store Listing

1. Go to https://play.google.com/console
2. Click **Create app**
3. Fill in details:
   - **App name**: Lumina
   - **Default language**: English (US)
   - **App or game**: App
   - **Free or paid**: Free (recommended for new apps)

4. Complete all required sections:
   - **App content** (Privacy policy, ads declaration, etc.)
   - **Store listing** (Description, screenshots, graphics)
   - **Main store listing** (Feature graphic, screenshots)

### Step 5: Required Assets for Play Store

| Asset | Size | Description |
|-------|------|-------------|
| App Icon | 512x512 PNG | Hi-res icon |
| Feature Graphic | 1024x500 PNG | Promotional banner |
| Phone Screenshots | 1080x1920 (2-8) | App screenshots |
| Tablet Screenshots | 1920x1200 (optional) | Tablet views |
| Short Description | 80 chars max | Brief tagline |
| Full Description | 4000 chars max | Detailed description |

### Sample Store Listing Copy

**Short Description:**
```
Your personal wellness companion - track habits, mood & meditations
```

**Full Description:**
```
🌟 LUMINA - Your Complete Wellness Journey

Transform your daily life with Lumina, the all-in-one wellness app designed to help you build healthy habits, track your mood, and achieve inner peace.

✨ KEY FEATURES:

📊 SMART DASHBOARD
• Real-time wellness score tracking
• Visual progress charts and insights
• Weekly and monthly trends analysis

🧘 MEDITATION & BREATHING
• Guided breathing exercises
• Multiple breathing techniques (Box, 4-7-8, Calm)
• Meditation timer with ambient sounds

😊 MOOD TRACKING
• Daily mood logging with notes
• Emotion pattern recognition
• Understand your emotional trends

🎯 HABIT BUILDING
• Create custom healthy habits
• Daily streak tracking
• Achievement milestones

🍎 NUTRITION LOGGING
• Quick meal tracking
• Calorie and water intake monitoring
• Nutrition insights

💤 SLEEP TRACKING
• Log sleep hours
• Track sleep quality
• Identify sleep patterns

🏃 ACTIVITY MONITORING
• Exercise logging
• Step counting integration
• Activity goals

🌙 DARK MODE
• Beautiful dark theme
• Easy on the eyes
• Battery efficient

🔒 PRIVACY FIRST
• Your data stays on your device
• Optional cloud backup
• No ads, no tracking

Start your wellness journey today with Lumina!

Download now and take the first step towards a healthier, happier you.
```

### Step 6: Upload & Submit
1. Upload your AAB file
2. Complete all required declarations
3. Submit for review (typically 1-3 days)

---

## iOS (Apple App Store)

### Prerequisites
- **Mac computer** (required for Xcode)
- **Xcode 15+** from Mac App Store
- **Apple Developer Account** - $99/year at https://developer.apple.com

### Step 1: Add iOS Platform
```bash
npx cap add ios
npm run build:ios
```

### Step 2: Open in Xcode
```bash
npm run cap:ios
```

### Step 3: Configure Signing
1. Select your project in Xcode
2. Go to **Signing & Capabilities**
3. Select your Team (Apple Developer account)
4. Enable **Automatically manage signing**

### Step 4: Build for App Store
1. Select **Any iOS Device** as target
2. **Product → Archive**
3. Click **Distribute App**
4. Select **App Store Connect**
5. Upload

### Step 5: App Store Connect Setup
1. Go to https://appstoreconnect.apple.com
2. Create new app
3. Fill in metadata (similar to Play Store)
4. Upload screenshots (various device sizes)
5. Submit for review (1-7 days typically)

---

## Alternative Stores

### Amazon Appstore
1. Create account at https://developer.amazon.com
2. Upload APK (not AAB)
3. Free to publish
4. Reaches Fire tablets and some Android devices

### Samsung Galaxy Store
1. Register at https://seller.samsungapps.com
2. Upload APK
3. Free to publish
4. Reaches Samsung devices

### Huawei AppGallery
1. Register at https://developer.huawei.com
2. Good for international reach
3. Required for Huawei devices (no Google Play)

---

## PWA Distribution

Your app is already a PWA! Users can install it directly from the browser.

### Microsoft Store (Easiest)
1. Go to https://pwabuilder.com
2. Enter your deployed URL
3. Click **Package for stores**
4. Download Windows package
5. Submit to Microsoft Store

### Direct PWA Install
Users can install your PWA by:
1. Visiting your website
2. Clicking the browser's install prompt
3. Or clicking "Add to Home Screen" on mobile

---

## Quick Commands Reference

```bash
# Development
npm run dev

# Build for production
npm run build

# Build and sync all platforms
npm run build:mobile

# Open Android Studio
npm run cap:android

# Open Xcode (Mac only)
npm run cap:ios

# Sync web changes to native
npm run cap:sync
```

---

## Build APK for Direct Distribution

If you want to distribute an APK directly (not through Play Store):

```bash
# In Android Studio
# Build → Build Bundle(s) / APK(s) → Build APK(s)
```

The APK will be at: `android/app/build/outputs/apk/debug/app-debug.apk`

For release APK (signed):
`android/app/build/outputs/apk/release/app-release.apk`

---

## Troubleshooting

### Common Issues

**1. Build fails with Gradle error**
```bash
cd android
./gradlew clean
./gradlew build
```

**2. Capacitor sync issues**
```bash
npx cap sync --force
```

**3. Plugin not found**
```bash
npm install @capacitor/[plugin-name]
npx cap sync
```

**4. iOS Pods issues (Mac)**
```bash
cd ios/App
pod install --repo-update
```

---

## App Information Summary

| Field | Value |
|-------|-------|
| App Name | Lumina |
| Bundle ID | app.lumina.wellness |
| Version | 1.0.0 |
| Category | Health & Fitness |
| Content Rating | Everyone |
| Supported | Android 5.0+, iOS 13.0+ |

---

## Next Steps

1. ✅ Build completed successfully
2. ⏳ Download Android Studio if not installed
3. ⏳ Run `npm run cap:android` to open project
4. ⏳ Generate signed AAB for Play Store
5. ⏳ Create Google Play Developer account ($25)
6. ⏳ Upload and submit for review

**Need help?** The Capacitor documentation is excellent:
https://capacitorjs.com/docs

Good luck with your app launch! 🚀
