# 🪟 Microsoft Store (PWA) Deployment Guide

## Overview
Microsoft Store via PWABuilder reaches:
- 💻 All Windows 10/11 PCs
- 📱 Windows tablets
- 🎮 Xbox consoles (limited)
- 🌍 240+ countries and regions

**Best Part**: Your app is already a PWA - no code changes needed!

---

## Step 1: Deploy Your PWA Online First

Before Microsoft Store submission, your PWA must be live on the web.

### Option A: Deploy to Vercel (Recommended - FREE)

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
cd MindLiftWeb
npm run build
vercel --prod
```

3. **Note your URL**: e.g., `https://lumina-wellness.vercel.app`

### Option B: Deploy to Netlify (FREE)

1. Go to https://netlify.com
2. Drag and drop your `dist` folder
3. Get your URL: e.g., `https://lumina-wellness.netlify.app`

### Option C: Deploy to GitHub Pages (FREE)

1. Create GitHub repository
2. Push your `dist` folder
3. Enable GitHub Pages in settings
4. URL: `https://yourusername.github.io/lumina`

---

## Step 2: Create Microsoft Partner Center Account

1. Go to **https://partner.microsoft.com/dashboard**
2. Click **"Sign up"** or sign in with Microsoft account
3. Complete registration:
   - Account type: Individual ($19 one-time) or Company ($99 one-time)
   - Contact information
   - Payout account (for paid apps)

**Cost**: $19 one-time for Individual ✅

---

## Step 3: Use PWABuilder to Package

1. Go to **https://www.pwabuilder.com**
2. Enter your deployed PWA URL
3. Click **"Start"**
4. PWABuilder analyzes your PWA
5. Click **"Package for stores"**
6. Select **"Windows"**
7. Download the MSIX package

### PWABuilder Settings:

| Setting | Value |
|---------|-------|
| Package ID | app.lumina.wellness |
| Publisher Display Name | Your Name or Company |
| App Display Name | Lumina - Wellness Tracker |
| Version | 1.0.0 |

---

## Step 4: Create App in Partner Center

1. Go to **Partner Center Dashboard**
2. Click **"Create a new app"**
3. Reserve app name: **"Lumina - Wellness Tracker"**

### App Identity Details:
```
Package/Identity/Name: Lumina.WellnessTracker
Package/Identity/Publisher: CN=YOUR_PUBLISHER_ID
```

---

## Step 5: Upload Package

1. In Partner Center, go to **"Packages"**
2. Click **"Upload"**
3. Select your MSIX file from PWABuilder
4. Wait for validation

---

## Step 6: Store Listing

### Description
```
🌟 LUMINA - Your Complete Wellness Journey

Transform your daily life with Lumina, the all-in-one wellness app for Windows.

✨ FEATURES:

📊 Smart Dashboard - Track your wellness score in real-time
🧘 Breathing Exercises - Guided techniques for relaxation
😊 Mood Tracking - Log emotions and find patterns
🎯 Habit Building - Create and track healthy habits
🍎 Nutrition Logging - Monitor meals and water intake
💤 Sleep Tracking - Understand your sleep patterns
🌙 Dark Mode - Beautiful, eye-friendly interface

🔒 Privacy First - Your data stays on your device

Perfect for:
• Mindfulness practice
• Daily habit tracking
• Stress management
• Health monitoring

Download now and start your wellness journey!
```

### Short Description
```
Personal wellness tracker with mood logging, breathing exercises, and habit building.
```

### Search Terms (Keywords)
```
wellness tracker
mood tracker
habit tracker
meditation app
breathing exercises
mindfulness
health tracker
sleep tracker
mental health
self care
daily habits
wellness score
```

---

## Step 7: Screenshots & Assets

### Required Assets

| Asset | Size | Requirement |
|-------|------|-------------|
| App Icon | 300 x 300 | Required |
| Store Logo | 720 x 1080 | Required |
| Screenshots | 1366 x 768 min | 1-10 required |
| Wide Tile | 2480 x 1200 | Optional |
| Hero Image | 1920 x 1080 | Optional |

### Screenshot Recommendations:
1. Dashboard view
2. Mood tracking interface
3. Breathing exercise in action
4. Habit tracker view
5. Analytics/insights page

---

## Step 8: Properties

### Category
- **Primary**: Health & Fitness
- **Secondary**: Productivity

### Age Rating
Complete IARC questionnaire:
- Violence: None
- Sexual Content: None
- Language: None
- Drugs/Alcohol: None

Expected: **Everyone (PEGI 3)**

### System Requirements
- **Minimum OS**: Windows 10 version 1903
- **Architecture**: x86, x64, ARM64
- **RAM**: 2 GB
- **Storage**: 50 MB

---

## Step 9: Pricing & Availability

### Markets
- Select **"All markets"** or specific countries

### Pricing
- **Free** (recommended)
- Or set a price (Microsoft takes 15% for apps)

### Release Date
- **Immediately** after certification
- Or **scheduled** date

### Distribution
- ✅ Make discoverable in Store
- ✅ Allow acquisition in all markets

---

## Step 10: Submit for Certification

1. Review all sections
2. Ensure all required fields are complete
3. Click **"Submit for certification"**
4. Wait for review

**Review Time**: 1-5 business days

---

## Alternative: Direct PWA Install (No Store)

Users can also install your PWA directly:

1. Visit your deployed URL in Microsoft Edge
2. Click the install icon (➕) in address bar
3. App installs as Windows app

This works without Store submission!

---

## Admin Dashboard Features

After approval, you can:
- 📊 **Analytics**: Acquisitions, usage, retention
- ⭐ **Reviews**: Read and respond to feedback
- 📈 **Health**: Crash reports, performance
- 🔄 **Updates**: Push new versions
- 💰 **Payouts**: Revenue tracking (if paid)
- 🎯 **Promotions**: Spotlight opportunities

---

## PWABuilder Checklist

Before packaging, ensure your PWA has:

- [x] **manifest.json** - ✅ Already created
- [x] **Service Worker** - ✅ Already created (sw.js)
- [x] **HTTPS** - Required for deployment
- [x] **Icons** - Multiple sizes in manifest
- [x] **Offline Support** - ✅ Already implemented

### Verify PWA Score:
1. Go to https://pwabuilder.com
2. Enter your URL
3. Check scores (aim for 100+ on all metrics)

---

## Manifest.json Verification

Your manifest should include:

```json
{
  "name": "Lumina - Wellness Tracker",
  "short_name": "Lumina",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#8b5cf6",
  "background_color": "#0f0f1a",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

---

## Complete Submission Checklist

- [ ] PWA deployed online (Vercel/Netlify/etc.)
- [ ] Microsoft Partner Center account created
- [ ] App name reserved
- [ ] MSIX package generated via PWABuilder
- [ ] Package uploaded to Partner Center
- [ ] Store listing completed
- [ ] Screenshots uploaded (min 1)
- [ ] Age rating completed
- [ ] Pricing configured
- [ ] Submitted for certification

---

## Common Issues & Solutions

### Issue: PWABuilder score too low
**Solution**: Ensure manifest.json has all required fields and icons

### Issue: Package validation failed
**Solution**: Check Publisher ID matches your Partner Center account

### Issue: Screenshots rejected
**Solution**: Ensure screenshots show actual app functionality

### Issue: Certification failed
**Solution**: Check email for specific failure reasons

---

## Support Links

- PWABuilder: https://www.pwabuilder.com
- Microsoft Partner Center: https://partner.microsoft.com/dashboard
- PWA Documentation: https://docs.pwabuilder.com
- Store Policies: https://docs.microsoft.com/windows/uwp/publish/store-policies

---

## Quick Deployment Steps

```bash
# 1. Build your app
npm run build

# 2. Deploy to Vercel
vercel --prod

# 3. Go to PWABuilder
# https://pwabuilder.com

# 4. Enter your Vercel URL
# Download Windows package

# 5. Upload to Partner Center
# Submit for review
```

---

**Estimated Time**: 30-45 minutes
**Review Time**: 1-5 business days  
**Cost**: $19 one-time (Individual) ✅
