# FinTrack Pro - Setup Guide

## 🚀 Quick Start

### Prerequisites
Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **Expo CLI** - Will be installed with dependencies
- **Git** - [Download](https://git-scm.com/)

### For Mobile Development:
- **iOS**: Xcode (Mac only) or Expo Go app
- **Android**: Android Studio or Expo Go app

---

## 📦 Installation Steps

### 1. Navigate to Project Directory
```bash
cd FinEase
```

### 2. Install Dependencies
```bash
npm install
```

Or if you prefer yarn:
```bash
yarn install
```

### 3. Start the Development Server
```bash
npm start
```

This will start the Expo development server and open the Expo DevTools in your browser.

---

## 📱 Running the App

### Option 1: Using Expo Go (Easiest)

1. **Install Expo Go** on your mobile device:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Scan the QR Code**:
   - After running `npm start`, a QR code will appear in the terminal
   - iOS: Open Camera app and scan the QR code
   - Android: Open Expo Go app and scan the QR code

### Option 2: Using iOS Simulator (Mac Only)

1. **Install Xcode** from the Mac App Store

2. **Install Xcode Command Line Tools**:
```bash
xcode-select --install
```

3. **Run on iOS Simulator**:
```bash
npm run ios
```

### Option 3: Using Android Emulator

1. **Install Android Studio**:
   - Download from [developer.android.com](https://developer.android.com/studio)
   - Install Android SDK and create a virtual device (AVD)

2. **Start Android Emulator** from Android Studio

3. **Run on Android Emulator**:
```bash
npm run android
```

### Option 4: Web Browser

```bash
npm run web
```

This will open the app in your default web browser.

---

## 🎯 First Time Setup

### 1. Start the App
```bash
npm start
```

### 2. Add Money to Wallet
- Open the app
- On the dashboard, tap "Add Money"
- Enter an amount (e.g., 1000)
- Tap "Add"

### 3. Create Your First Transaction
- Navigate to "Transactions" tab
- Tap the "+" button
- Select type (Income or Expense)
- Enter amount and description
- Choose a category
- Tap "Add"

### 4. Set a Budget
- Navigate to "Budget" tab
- Tap the "+" button
- Enter budget amount
- Select a category
- Tap "Set Budget"

### 5. View Insights
- Navigate to "Insights" tab
- See your spending breakdown
- View smart insights and tips

---

## 🐛 Troubleshooting

### Metro Bundler Issues
```bash
# Clear cache and restart
npm start -- --clear

# Or manually clear cache
rm -rf node_modules
npm install
npm start -- --reset-cache
```

### iOS Build Issues
```bash
# Clear iOS build
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
npm run ios
```

### Android Build Issues
```bash
# Clean Android build
cd android
./gradlew clean
cd ..
npm run android
```

### Port Already in Use
```bash
# Kill process on port 8081
npx kill-port 8081

# Or use a different port
npm start -- --port 8082
```

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] App starts without errors
- [ ] Can navigate between tabs
- [ ] Can add money to wallet
- [ ] Can create transactions
- [ ] Can set budgets
- [ ] Can view insights
- [ ] Dark mode toggle works
- [ ] Data persists after app restart

---

**Happy Tracking! 💰**
