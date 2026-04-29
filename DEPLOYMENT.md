# FinTrack Pro - Deployment Guide

## 🚀 Deployment Options

FinTrack Pro can be deployed in multiple ways depending on your target platform.

---

## 📱 Option 1: Expo Go (Development/Testing)

### Best For
- Quick testing
- Development
- Sharing with testers
- No app store submission needed

### Steps
1. **Start the development server**:
```bash
cd FinEase
npm start
```

2. **Share the QR code** with testers
3. **Testers scan** with Expo Go app
4. **App runs** on their device

### Pros
- ✅ Instant deployment
- ✅ No build process
- ✅ Easy updates
- ✅ Free

### Cons
- ❌ Requires Expo Go app
- ❌ Not suitable for production
- ❌ Limited native features

---

## 🏗️ Option 2: EAS Build (Recommended for Production)

### Best For
- Production apps
- App store submission
- Standalone apps
- Full native features

### Prerequisites
- Expo account (free)
- EAS CLI installed
- Apple Developer account (for iOS)
- Google Play Developer account (for Android)

### Setup

1. **Install EAS CLI**:
```bash
npm install -g eas-cli
```

2. **Login to Expo**:
```bash
eas login
```

3. **Configure EAS**:
```bash
cd FinEase
eas build:configure
```

This creates `eas.json` with build configurations.

### Building for iOS

1. **Build for iOS**:
```bash
eas build --platform ios
```

2. **Choose build type**:
   - Development build (for testing)
   - Production build (for App Store)

3. **Wait for build** (10-30 minutes)

4. **Download IPA** or submit to App Store:
```bash
eas submit --platform ios
```

### Building for Android

1. **Build for Android**:
```bash
eas build --platform android
```

2. **Choose build type**:
   - APK (for direct installation)
   - AAB (for Play Store)

3. **Wait for build** (10-30 minutes)

4. **Download APK/AAB** or submit to Play Store:
```bash
eas submit --platform android
```

### Build Profiles

Edit `eas.json` to customize builds:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "distribution": "store"
    }
  }
}
```

---

## 🌐 Option 3: Web Deployment

### Best For
- Web version
- Progressive Web App (PWA)
- Browser access
- Cross-platform reach

### Build for Web

1. **Export web build**:
```bash
cd FinEase
npx expo export --platform web
```

2. **Output location**: `dist/` folder

### Deployment Platforms

#### Netlify
1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --dir=dist --prod
```

#### Vercel
1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel --prod
```

#### GitHub Pages
1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
{
  "scripts": {
    "deploy": "gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

---

## 📦 Pre-Deployment Checklist

### Code Quality
- [ ] All features tested
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Code is formatted
- [ ] Comments are clear

### Configuration
- [ ] App name updated in `app.json`
- [ ] App icon created (1024x1024)
- [ ] Splash screen created
- [ ] Version number set
- [ ] Bundle identifier set (iOS)
- [ ] Package name set (Android)

### Assets
- [ ] App icon (1024x1024 PNG)
- [ ] Splash screen (1284x2778 PNG)
- [ ] Adaptive icon (Android)
- [ ] Favicon (web)

### Testing
- [ ] Tested on iOS
- [ ] Tested on Android
- [ ] Tested on web
- [ ] Dark mode tested
- [ ] Data persistence tested
- [ ] All features working

### Legal
- [ ] Privacy policy created
- [ ] Terms of service created
- [ ] App store description written
- [ ] Screenshots prepared
- [ ] Keywords defined

---

## 🍎 iOS App Store Submission

### Requirements
- Apple Developer account ($99/year)
- App Store Connect access
- App icon and screenshots
- Privacy policy URL
- App description

### Steps

1. **Build with EAS**:
```bash
eas build --platform ios --profile production
```

2. **Submit to App Store**:
```bash
eas submit --platform ios
```

3. **Or manually**:
   - Download IPA from EAS
   - Upload to App Store Connect
   - Fill in app information
   - Submit for review

### App Store Information
- **App Name**: FinTrack Pro
- **Category**: Finance
- **Age Rating**: 4+
- **Price**: Free
- **Description**: See below

### Description Template
```
FinTrack Pro - Your Personal Finance Companion

Take control of your finances with FinTrack Pro, a modern and intuitive personal finance management app.

FEATURES:
• Track income and expenses
• Set and monitor budgets
• View spending insights
• Beautiful charts and analytics
• Dark mode support
• Secure local storage
• No account required

PERFECT FOR:
• Personal finance management
• Budget tracking
• Expense monitoring
• Financial planning

Download FinTrack Pro today and start your journey to financial wellness!
```

---

## 🤖 Google Play Store Submission

### Requirements
- Google Play Developer account ($25 one-time)
- Play Console access
- App icon and screenshots
- Privacy policy URL
- App description

### Steps

1. **Build with EAS**:
```bash
eas build --platform android --profile production
```

2. **Submit to Play Store**:
```bash
eas submit --platform android
```

3. **Or manually**:
   - Download AAB from EAS
   - Upload to Play Console
   - Fill in app information
   - Submit for review

### Play Store Information
- **App Name**: FinTrack Pro
- **Category**: Finance
- **Content Rating**: Everyone
- **Price**: Free
- **Description**: Same as iOS

---

## 🔧 Configuration Files

### app.json
```json
{
  "expo": {
    "name": "FinTrack Pro",
    "slug": "fintrack-pro",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/images/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.yourcompany.fintrackpro"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.yourcompany.fintrackpro"
    }
  }
}
```

### eas.json
```json
{
  "cli": {
    "version": ">= 5.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "distribution": "store"
    }
  },
  "submit": {
    "production": {}
  }
}
```

---

## 📸 Screenshots Guide

### Required Screenshots

**iOS:**
- 6.5" Display (1284 x 2778)
- 5.5" Display (1242 x 2208)

**Android:**
- Phone (1080 x 1920)
- Tablet (1536 x 2048)

### Screenshot Ideas
1. Dashboard with balance
2. Transaction list
3. Budget tracking
4. Insights and charts
5. Dark mode view

---

## 🔐 Security Considerations

### Before Deployment
- [ ] Remove debug logs
- [ ] Remove test data
- [ ] Secure API keys (if any)
- [ ] Enable production mode
- [ ] Test data encryption
- [ ] Review permissions

---

## 📊 Post-Deployment

### Monitoring
- Track app downloads
- Monitor crash reports
- Review user feedback
- Check performance metrics
- Update regularly

### Updates
```bash
# Increment version in app.json
# Build new version
eas build --platform all --profile production

# Submit update
eas submit --platform all
```

---

## 🆘 Troubleshooting

### Build Fails
- Check eas.json configuration
- Verify credentials
- Check build logs
- Try clearing cache

### Submission Rejected
- Review rejection reason
- Fix issues
- Resubmit

### App Crashes
- Check crash logs
- Test thoroughly
- Fix bugs
- Release update

---

## 💰 Cost Breakdown

### Development (Free)
- ✅ Expo Go testing
- ✅ Local development
- ✅ Web deployment (free hosting)

### Production
- **iOS**: $99/year (Apple Developer)
- **Android**: $25 one-time (Google Play)
- **EAS Build**: Free tier available
- **Hosting**: Free (Netlify/Vercel)

---

## 📚 Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build Guide](https://docs.expo.dev/build/introduction/)
- [App Store Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Play Store Guidelines](https://play.google.com/about/developer-content-policy/)

---

## ✅ Deployment Checklist

- [ ] Code tested and working
- [ ] Version number updated
- [ ] App icon created
- [ ] Splash screen created
- [ ] App name finalized
- [ ] Bundle ID/Package name set
- [ ] Privacy policy created
- [ ] Screenshots prepared
- [ ] App description written
- [ ] Build successful
- [ ] Submission complete
- [ ] App approved
- [ ] App live!

---

**FinTrack Pro v1.0.0** - Deployment Guide

**Ready to deploy your app? Follow this guide step by step!** 🚀
