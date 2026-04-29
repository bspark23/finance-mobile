# FinTrack Pro �

A modern, production-ready fintech mobile application built with React Native and Expo. Track your finances, manage budgets, and gain insights into your spending habits with a beautiful, intuitive interface.

![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![React Native](https://img.shields.io/badge/React%20Native-0.74.3-blue.svg)
![Expo](https://img.shields.io/badge/Expo-51.0.22-black.svg)

## ✨ Features

### 📊 Dashboard
- **Wallet Balance Display** - Real-time balance tracking
- **Income & Expense Summary** - Quick overview of your finances
- **Weekly Spending Chart** - Visual representation of your spending patterns
- **Recent Transactions** - Quick access to latest financial activities
- **Quick Actions** - Fast navigation to key features

### 💸 Transactions
- **Add Transactions** - Record income and expenses with ease
- **Smart Categorization** - Predefined categories with custom icons
- **Transaction History** - Complete list of all financial activities
- **Advanced Filtering** - Filter by type (income/expense) and date (today/week/month)
- **Detailed Information** - Amount, category, description, and date for each transaction

### 📈 Budget Management
- **Set Monthly Budgets** - Define spending limits per category
- **Real-time Tracking** - Monitor spending against budgets
- **Visual Progress Bars** - See budget utilization at a glance
- **Over-Budget Warnings** - Get alerted when exceeding limits
- **Remaining Balance** - Know how much you have left to spend

### 🎯 Insights & Analytics
- **Spending Breakdown** - Pie chart visualization by category
- **Smart Insights** - AI-powered spending analysis
- **Trend Detection** - Compare week-over-week spending
- **Budget Status** - Overall budget health monitoring
- **Detailed Breakdown** - Category-wise spending percentages
- **Smart Tips** - Personalized financial advice

### 🎨 UI/UX Features
- **Modern Design** - Clean, professional fintech interface
- **Dark Mode** - Full dark theme support
- **Green Theme** - Professional green color palette
- **Smooth Animations** - Polished user experience
- **Empty States** - Helpful guidance when no data exists
- **Loading States** - Professional loading indicators
- **Responsive Layout** - Works on all screen sizes

### 💼 Additional Features
- **Wallet Simulation** - Add money to your virtual wallet
- **Data Persistence** - All data saved locally with AsyncStorage
- **Profile Management** - User settings and preferences
- **Data Export** - Export your financial data
- **Clear Data** - Reset app data when needed

## � Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

1. **Clone the repository**
```bash
cd FinEase
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

4. **Run on your device**
- **iOS**: Press `i` in the terminal or run `npm run ios`
- **Android**: Press `a` in the terminal or run `npm run android`
- **Web**: Press `w` in the terminal or run `npm run web`

### Quick Start Commands

```bash
# Start Expo development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web

# Run tests
npm test

# Lint code
npm run lint
```

## 📱 App Structure

```
FinEase/
├── app/                      # Main application screens
│   ├── (tabs)/              # Tab-based navigation
│   │   ├── dashboard.tsx    # Main dashboard
│   │   ├── transactions.tsx # Transaction management
│   │   ├── budget.tsx       # Budget tracking
│   │   ├── insights.tsx     # Analytics & insights
│   │   └── profile.tsx      # User profile
│   ├── index.tsx            # App entry point
│   └── _layout.tsx          # Root layout
├── components/              # Reusable components
│   ├── dashboard/          # Dashboard-specific components
│   ├── ui/                 # UI components
│   └── navigation/         # Navigation components
├── constants/              # App constants
│   ├── Colors.ts          # Color theme
│   └── categories.ts      # Transaction categories
├── context/               # React Context
│   └── AppContext.tsx    # Global app state
├── types/                # TypeScript types
│   └── index.ts         # Type definitions
├── utils/               # Utility functions
│   └── helpers.ts      # Helper functions
└── assets/             # Images, fonts, etc.
```

## 🎨 Color Palette

### Light Mode
- Primary: `#10B981` (Green)
- Secondary: `#34D399` (Light Green)
- Background: `#F9FAFB` (Light Gray)
- Card: `#FFFFFF` (White)
- Text: `#1F2937` (Dark Gray)

### Dark Mode
- Primary: `#10B981` (Green)
- Secondary: `#34D399` (Light Green)
- Background: `#111827` (Dark)
- Card: `#1F2937` (Dark Gray)
- Text: `#F9FAFB` (Light)

## 📦 Key Dependencies

- **React Native**: 0.74.3
- **Expo**: ~51.0.22
- **Expo Router**: ~3.5.18 (File-based routing)
- **React Native Chart Kit**: ^6.12.0 (Charts)
- **AsyncStorage**: ^1.24.0 (Data persistence)
- **Vector Icons**: ^14.0.2 (Icons)
- **TypeScript**: ~5.3.3

## 🔧 Configuration

### App Configuration
Edit `app.json` to customize:
- App name and slug
- Icon and splash screen
- Orientation and theme
- Platform-specific settings

### Theme Customization
Edit `constants/Colors.ts` to change the color scheme.

### Categories
Edit `constants/categories.ts` to add or modify transaction categories.

## 📊 Features in Detail

### Transaction Categories

**Expense Categories:**
- Food 🍴
- Transport 🚗
- Bills 📄
- Shopping 🛒
- Entertainment 🎬
- Health ❤️
- Education 🎓
- Other

**Income Categories:**
- Salary 💰
- Freelance 💼
- Investment 📈
- Gift 🎁
- Other

### Data Management
All data is stored locally using AsyncStorage:
- Transactions
- Budgets
- Categories
- User preferences
- Theme settings

## 🎯 Usage Tips

1. **Start by adding money** to your wallet from the dashboard
2. **Set budgets** for your main spending categories
3. **Record transactions** as they happen for accurate tracking
4. **Check insights** weekly to understand your spending patterns
5. **Adjust budgets** based on your actual spending habits

## 🔒 Privacy & Security

- All data is stored locally on your device
- No data is sent to external servers
- No account creation required
- Complete control over your financial data

## 🐛 Troubleshooting

### Common Issues

**Metro bundler issues:**
```bash
npm start -- --reset-cache
```

**iOS build issues:**
```bash
cd ios && pod install && cd ..
npm run ios
```

**Android build issues:**
```bash
cd android && ./gradlew clean && cd ..
npm run android
```

## 🤝 Contributing

This is a production-ready template. Feel free to customize and extend it for your needs.

## 📄 License

This project is open source and available for personal and commercial use.

## 🎉 Acknowledgments

- Built with React Native and Expo
- Icons by FontAwesome
- Charts by React Native Chart Kit

## 📞 Support

For issues or questions, please check the documentation or create an issue in the repository.

---

**Made with ❤️ using React Native & Expo**

**FinTrack Pro v1.0.0** - Your Personal Finance Companion
