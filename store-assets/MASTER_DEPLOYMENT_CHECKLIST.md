# 🚀 Master Deployment Checklist - All Three Stores

## Your Apps & APKs Ready

| File | Location | Size | Purpose |
|------|----------|------|---------|
| Debug APK | `android/app/build/outputs/apk/debug/app-debug.apk` | 5.77 MB | Testing |
| Release APK | `android/app/build/outputs/apk/release/app-release-unsigned.apk` | 4.52 MB | Store submission |
| Web Build | `dist/` folder | ~250 KB | PWA/Web deployment |

---

## 📋 Pre-Deployment Requirements

### Common Requirements (All Stores)

- [ ] **Privacy Policy URL** - Create at https://lumina-wellness.app/privacy
- [ ] **Support Email** - Set up support@lumina-wellness.app
- [ ] **App Icon** - 512x512 PNG (convert from resources/icon.svg)
- [ ] **Screenshots** - Minimum 3-4 for each store
- [ ] **Feature Graphic** - 1024x500 banner image

### Quick Privacy Policy Generator
Use https://app-privacy-policy-generator.nisrulz.com/ to generate one for free.

---

## 🛒 Store 1: Amazon Appstore

### Account Setup
- [ ] Go to https://developer.amazon.com
- [ ] Create Amazon Developer account (FREE)
- [ ] Complete tax interview
- [ ] Verify email

### App Submission
- [ ] Create new Android app
- [ ] Upload signed APK
- [ ] Fill store listing (copy from store-listing.json)
- [ ] Upload 512x512 icon
- [ ] Upload 3+ screenshots (1080x1920)
- [ ] Complete content rating questionnaire
- [ ] Set pricing (Free)
- [ ] Submit for review

**📍 Guide**: [AMAZON_APPSTORE_GUIDE.md](./AMAZON_APPSTORE_GUIDE.md)
**⏱️ Review Time**: 1-3 days
**💰 Cost**: FREE

---

## 📱 Store 2: Samsung Galaxy Store

### Account Setup
- [ ] Go to https://seller.samsungapps.com
- [ ] Create/login Samsung account
- [ ] Register as seller (FREE)
- [ ] Verify email

### App Submission
- [ ] Create new Android app
- [ ] Upload signed APK
- [ ] Fill app information (copy from store-listing.json)
- [ ] Upload 512x512 icon
- [ ] Upload 4+ screenshots (1080x1920)
- [ ] Complete IARC age rating
- [ ] Add privacy policy URL
- [ ] Set distribution (Free, All countries)
- [ ] Submit for certification

**📍 Guide**: [SAMSUNG_GALAXY_STORE_GUIDE.md](./SAMSUNG_GALAXY_STORE_GUIDE.md)
**⏱️ Review Time**: 3-5 days
**💰 Cost**: FREE

---

## 🪟 Store 3: Microsoft Store (PWA)

### Step 1: Deploy PWA Online
- [ ] Build: `npm run build`
- [ ] Deploy to Vercel: `vercel --prod`
- [ ] Note your URL: ___________________

### Step 2: Account Setup
- [ ] Go to https://partner.microsoft.com/dashboard
- [ ] Create Partner Center account ($19 one-time)
- [ ] Complete account setup

### Step 3: Package & Submit
- [ ] Go to https://pwabuilder.com
- [ ] Enter your deployed URL
- [ ] Generate Windows package (MSIX)
- [ ] Reserve app name in Partner Center
- [ ] Upload MSIX package
- [ ] Fill store listing
- [ ] Upload screenshots
- [ ] Complete age rating
- [ ] Submit for certification

**📍 Guide**: [MICROSOFT_STORE_GUIDE.md](./MICROSOFT_STORE_GUIDE.md)
**⏱️ Review Time**: 1-5 days
**💰 Cost**: $19 one-time

---

## 🔐 APK Signing (Required for Amazon & Samsung)

### Create Keystore (One-time)
```bash
keytool -genkey -v -keystore lumina-release.keystore -alias lumina -keyalg RSA -keysize 2048 -validity 10000
```

### Sign APK
```bash
# Method 1: Using jarsigner
jarsigner -verbose -sigalg SHA256withRSA -digestalg SHA-256 -keystore lumina-release.keystore app-release-unsigned.apk lumina

# Method 2: Using apksigner (recommended)
apksigner sign --ks lumina-release.keystore --out lumina-signed.apk app-release-unsigned.apk
```

### Or Use Android Studio
1. Build → Generate Signed Bundle/APK
2. Select APK
3. Create or select keystore
4. Build release

⚠️ **IMPORTANT**: Save your keystore securely! You need it for all future updates!

---

## 📸 Screenshot Checklist

Create screenshots showing:
1. [ ] Main dashboard/home screen
2. [ ] Mood tracking feature
3. [ ] Breathing exercises
4. [ ] Habit tracker
5. [ ] Analytics/insights page
6. [ ] Settings/profile page

### Tools to Capture Screenshots:
- **Android**: Use emulator screenshot or real device
- **Web**: Use browser DevTools device mode
- **Mockup**: Use https://mockuphone.com for device frames

---

## 📝 Copy-Paste Store Listing

### Short Description (80 chars)
```
Your personal wellness companion - track habits, mood & meditations
```

### Keywords
```
wellness, health tracker, mood tracker, habit tracker, meditation, breathing exercises, mindfulness, sleep tracker, fitness, mental health
```

---

## 🎯 Quick Commands

```bash
# Build release APK
cd android && .\gradlew.bat assembleRelease

# Build web for PWA
npm run build

# Deploy to Vercel
vercel --prod

# Sync Capacitor
npm run build:mobile
```

---

## 📊 Expected Timeline

| Day | Task |
|-----|------|
| 1 | Create all store accounts, sign APK |
| 2 | Submit to Amazon & Samsung |
| 3 | Deploy PWA, submit to Microsoft |
| 4-7 | Wait for reviews |
| 8+ | Apps live on all stores! 🎉 |

---

## 🔄 After Approval - Admin Tasks

### Regular Updates
1. Make code changes
2. Increment version in package.json
3. Run `npm run build:mobile`
4. Sign new APK
5. Upload to each store

### Monitor Performance
- Check downloads weekly
- Respond to reviews within 24 hours
- Fix reported bugs quickly
- Update screenshots for new features

---

## 💡 Tips for Success

1. **Quick Approval**: Complete all fields accurately
2. **Good Screenshots**: Show real app features
3. **Keywords**: Use relevant search terms
4. **Privacy Policy**: Required by all stores
5. **Updates**: Regular updates improve ranking

---

## 📞 Support Links

| Store | Support URL |
|-------|-------------|
| Amazon | https://developer.amazon.com/support |
| Samsung | https://seller.samsungapps.com/help |
| Microsoft | https://partner.microsoft.com/support |

---

## ✅ Final Checklist Summary

| Store | Account | APK/Package | Listing | Screenshots | Submitted |
|-------|---------|-------------|---------|-------------|-----------|
| Amazon | [ ] | [ ] | [ ] | [ ] | [ ] |
| Samsung | [ ] | [ ] | [ ] | [ ] | [ ] |
| Microsoft | [ ] | [ ] | [ ] | [ ] | [ ] |

---

Good luck with your app launch! 🚀🎉
