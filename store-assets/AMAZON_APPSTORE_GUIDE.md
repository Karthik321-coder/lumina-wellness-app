# 🛒 Amazon Appstore Deployment Guide

## Overview
Amazon Appstore is FREE to publish and reaches:
- 📱 All Amazon Fire tablets
- 📺 Fire TV devices
- 🤖 Android devices with Amazon Appstore installed
- 🌍 200+ countries worldwide

---

## Step 1: Create Amazon Developer Account

1. Go to **https://developer.amazon.com/apps-and-games**
2. Click **"Sign in"** → **"Create your Amazon Developer account"**
3. Fill in your details:
   - Name
   - Email
   - Password
4. Accept Developer Agreement
5. Complete tax identity interview (required for payments)

**Cost**: FREE ✅

---

## Step 2: Create New App

1. Go to **Amazon Developer Console**: https://developer.amazon.com/apps-and-games/console/apps
2. Click **"Add New App"**
3. Select **"Android"**
4. Fill in:
   - **App title**: Lumina - Wellness Tracker
   - **App SKU**: lumina-wellness-001
   - **Category**: Health & Fitness

---

## Step 3: Upload APK

### Your APK Location:
```
android\app\build\outputs\apk\release\app-release-unsigned.apk
```

**Note**: For production, you should sign your APK. Amazon also supports unsigned APKs for testing.

### To Sign Your APK:

1. Generate a keystore (if you haven't):
```bash
keytool -genkey -v -keystore lumina-release.keystore -alias lumina -keyalg RSA -keysize 2048 -validity 10000
```

2. Sign the APK:
```bash
jarsigner -verbose -sigalg SHA256withRSA -digestalg SHA-256 -keystore lumina-release.keystore app-release-unsigned.apk lumina
```

3. Align the APK:
```bash
zipalign -v 4 app-release-unsigned.apk lumina-release.apk
```

### Upload in Console:
1. Go to **"APK Files"** tab
2. Click **"Upload APK"**
3. Select your APK file
4. Amazon will analyze compatibility

---

## Step 4: App Listing Details

### General Information
| Field | Value |
|-------|-------|
| App Title | Lumina - Wellness Tracker |
| Short Description | Your personal wellness companion - track habits, mood & meditations |
| Category | Health & Fitness |
| Content Rating | Everyone |

### Long Description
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

🔒 PRIVACY FIRST
• Your data stays on your device
• Optional cloud backup
• No ads, no tracking

Start your wellness journey today!
```

### Keywords (enter in Amazon console)
```
wellness, health tracker, mood tracker, habit tracker, meditation, breathing exercises, mindfulness, sleep tracker, fitness, mental health
```

---

## Step 5: Required Images

### App Icon
- **Size**: 512 x 512 PNG
- **Location**: Use `resources/icon.svg` (convert to PNG)

### Screenshots (Required: 3-10)
- **Phone**: 1080 x 1920 or 1920 x 1080
- **Tablet 7"**: 1280 x 800 or 800 x 1280
- **Tablet 10"**: 1920 x 1200 or 1200 x 1920

### Feature Graphic (Optional but recommended)
- **Size**: 1024 x 500 PNG

---

## Step 6: Content Rating

1. Go to **"Content Rating"** section
2. Answer the questionnaire:
   - Violence: None
   - Sexual Content: None
   - User Generated Content: None (unless you enable it)
   - Profanity: None
   - Alcohol/Drugs: None
   - Gambling: None

Expected Rating: **Everyone**

---

## Step 7: Pricing & Availability

1. **Base Price**: Free (or set a price)
2. **Countries**: Select "All countries" or specific regions
3. **Release Date**: Now or scheduled

---

## Step 8: Submit for Review

1. Click **"Submit App"**
2. Review time: **1-3 business days**
3. You'll receive email notification when approved

---

## Admin Dashboard Features

Once published, you can:
- 📊 View downloads and revenue
- ⭐ Respond to user reviews
- 📈 Track performance metrics
- 🔄 Push app updates
- 🎯 Run promotions

---

## Fire TV Compatibility (Bonus)

Your app can also run on Fire TV! To optimize:
1. Ensure D-pad navigation works
2. Test with remote control
3. Add TV-specific layouts (optional)

---

## Checklist

- [ ] Amazon Developer account created
- [ ] Tax identity completed
- [ ] APK signed and uploaded
- [ ] App title and description filled
- [ ] Screenshots uploaded (min 3)
- [ ] App icon uploaded (512x512)
- [ ] Content rating completed
- [ ] Pricing set
- [ ] Submitted for review

---

## Support Links

- Amazon Developer Docs: https://developer.amazon.com/docs/app-submission/submitting-apps-to-amazon-appstore.html
- Amazon Appstore Console: https://developer.amazon.com/apps-and-games/console/apps
- Support: https://developer.amazon.com/support

---

**Estimated Time**: 30-45 minutes to complete submission
**Review Time**: 1-3 business days
**Cost**: FREE ✅
