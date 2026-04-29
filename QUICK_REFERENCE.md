# FinTrack Pro - Quick Reference Guide

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

---

## 📱 App Navigation

### Bottom Tabs
1. **Home** (Dashboard) - Overview of finances
2. **Transactions** - Add and view transactions
3. **Budget** - Set and track budgets
4. **Insights** - View analytics
5. **Profile** - Settings and preferences

---

## 🎯 Key Features Quick Access

### Add Money to Wallet
1. Go to Dashboard
2. Tap "Add Money" button
3. Enter amount
4. Tap "Add"

### Add Transaction
1. Go to Transactions tab
2. Tap "+" button (top right)
3. Select Income or Expense
4. Enter amount and description
5. Choose category
6. Tap "Add"

### Set Budget
1. Go to Budget tab
2. Tap "+" button (top right)
3. Enter budget amount
4. Select category
5. Tap "Set Budget"

### View Insights
1. Go to Insights tab
2. View pie chart
3. Read smart insights
4. Check budget status

### Toggle Dark Mode
1. Go to Profile tab
2. Toggle "Dark Mode" switch

---

## 🎨 Customization Quick Guide

### Change Primary Color
**File**: `constants/Colors.ts`
```typescript
primary: '#10B981', // Change this
```

### Add New Category
**File**: `constants/categories.ts`
```typescript
{ 
  id: 'new-id', 
  name: 'Category Name', 
  icon: 'icon-name', 
  color: '#FF6B6B', 
  type: 'expense' 
}
```

### Change App Name
**File**: `app.json`
```json
{
  "expo": {
    "name": "Your App Name"
  }
}
```

---

## 📂 Important Files

### Screens
- `app/(tabs)/dashboard.tsx` - Main dashboard
- `app/(tabs)/transactions.tsx` - Transactions
- `app/(tabs)/budget.tsx` - Budgets
- `app/(tabs)/insights.tsx` - Analytics
- `app/(tabs)/profile.tsx` - Profile

### Components
- `components/ui/Button.tsx` - Button component
- `components/ui/Card.tsx` - Card component
- `components/ui/Input.tsx` - Input component

### Configuration
- `constants/Colors.ts` - Color theme
- `constants/categories.ts` - Categories
- `context/AppContext.tsx` - Global state
- `app.json` - Expo config

---

## 🔧 Common Tasks

### Clear Cache
```bash
npm start -- --clear
```

### Reset Project
```bash
rm -rf node_modules
npm install
```

### Clear Data (In App)
1. Go to Profile
2. Tap "Clear All Data"
3. Confirm

---

## 📊 Data Structure

### Transaction
```typescript
{
  id: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
  date: string;
}
```

### Budget
```typescript
{
  id: string;
  category: string;
  amount: number;
  spent: number;
}
```

### Category
```typescript
{
  id: string;
  name: string;
  icon: string;
  color: string;
  type: 'expense' | 'income';
}
```

---

## 🎨 Available Icons (FontAwesome)

Common icons used in the app:
- `home` - Home
- `exchange` - Transactions
- `pie-chart` - Budget
- `bar-chart` - Insights
- `user` - Profile
- `plus` - Add
- `dollar` - Money
- `cutlery` - Food
- `car` - Transport
- `shopping-cart` - Shopping
- `film` - Entertainment
- `heartbeat` - Health

[Full icon list](https://fontawesome.com/v4/icons/)

---

## 🐛 Quick Troubleshooting

### App won't start
```bash
npm start -- --reset-cache
```

### Module not found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port in use
```bash
npx kill-port 8081
```

### iOS build fails
```bash
cd ios && pod install && cd ..
```

---

## 📱 Testing Checklist

- [ ] Add money to wallet
- [ ] Create income transaction
- [ ] Create expense transaction
- [ ] Set a budget
- [ ] View insights
- [ ] Toggle dark mode
- [ ] Filter transactions
- [ ] Check budget warnings
- [ ] Restart app (data persists)

---

## 🎯 Feature Locations

| Feature | Location | Action |
|---------|----------|--------|
| Add Money | Dashboard | Tap "Add Money" |
| Add Transaction | Transactions | Tap "+" |
| Set Budget | Budget | Tap "+" |
| View Chart | Dashboard/Insights | Auto-displayed |
| Dark Mode | Profile | Toggle switch |
| Clear Data | Profile | Tap "Clear All Data" |
| Filter Transactions | Transactions | Tap filter buttons |

---

## 💡 Pro Tips

1. **Add transactions regularly** for accurate insights
2. **Set realistic budgets** based on spending patterns
3. **Check insights weekly** to understand trends
4. **Use categories consistently** for better analytics
5. **Enable dark mode** for night usage
6. **Filter transactions** to find specific items quickly

---

## 📞 Quick Links

- [Full Documentation](README.md)
- [Setup Guide](SETUP_GUIDE.md)
- [Feature List](FEATURES.md)
- [Project Summary](PROJECT_SUMMARY.md)

---

**FinTrack Pro v1.0.0** - Quick Reference Guide
