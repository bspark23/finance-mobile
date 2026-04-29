# FinTrack Pro - App Structure

## 📱 Screen Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      FinTrack Pro                           │
│                     (Root Layout)                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Tab Navigation                           │
│  ┌──────┬──────────────┬────────┬──────────┬─────────┐    │
│  │ Home │ Transactions │ Budget │ Insights │ Profile │    │
│  └──────┴──────────────┴────────┴──────────┴─────────┘    │
└─────────────────────────────────────────────────────────────┘
       │         │            │          │          │
       ▼         ▼            ▼          ▼          ▼
   Dashboard  Transactions  Budget   Insights   Profile
```

---

## 🏠 Dashboard Screen

```
┌─────────────────────────────────────┐
│  💰 Wallet Card                     │
│  Balance: $1,234.56                 │
│  [Add Money]                        │
├─────────────────────────────────────┤
│  📊 Summary Cards                   │
│  ┌──────────┐  ┌──────────┐       │
│  │ Income   │  │ Expense  │       │
│  │ $2,000   │  │ $765.44  │       │
│  └──────────┘  └──────────┘       │
├─────────────────────────────────────┤
│  ⚡ Quick Actions                   │
│  [Add] [Budget] [Insights]         │
├─────────────────────────────────────┤
│  📈 Weekly Spending Chart           │
│  [Bar Chart - 7 days]              │
├─────────────────────────────────────┤
│  📝 Recent Transactions             │
│  • Food - $25.00                   │
│  • Transport - $15.50              │
│  • Shopping - $89.99               │
│  [View All]                        │
└─────────────────────────────────────┘
```

---

## 💸 Transactions Screen

```
┌─────────────────────────────────────┐
│  Transactions              [+]      │
├─────────────────────────────────────┤
│  Filters:                           │
│  [All] [Income] [Expense]          │
│  [All] [Today] [Week] [Month]      │
├─────────────────────────────────────┤
│  Transaction List:                  │
│  ┌───────────────────────────────┐ │
│  │ 🍴 Food                       │ │
│  │ Lunch at restaurant           │ │
│  │ Today              -$25.00    │ │
│  └───────────────────────────────┘ │
│  ┌───────────────────────────────┐ │
│  │ 🚗 Transport                  │ │
│  │ Uber ride                     │ │
│  │ Yesterday          -$15.50    │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘

Add Transaction Modal:
┌─────────────────────────────────────┐
│  Add Transaction                    │
├─────────────────────────────────────┤
│  [Expense] [Income]                │
│                                     │
│  Amount: [____]                    │
│  Description: [____]               │
│                                     │
│  Category:                         │
│  [🍴] [🚗] [📄] [🛒]              │
│  [🎬] [❤️] [🎓] [•••]            │
│                                     │
│  [Cancel]  [Add]                   │
└─────────────────────────────────────┘
```

---

## 📊 Budget Screen

```
┌─────────────────────────────────────┐
│  Budgets                   [+]      │
├─────────────────────────────────────┤
│  Budget Cards:                      │
│  ┌───────────────────────────────┐ │
│  │ 🍴 Food              [!]      │ │
│  │ $450.00 of $400.00            │ │
│  │ ████████████░░ 112%           │ │
│  │ Over budget: $50.00           │ │
│  └───────────────────────────────┘ │
│  ┌───────────────────────────────┐ │
│  │ 🚗 Transport                  │ │
│  │ $120.00 of $200.00            │ │
│  │ ██████░░░░░░░░ 60%            │ │
│  │ Remaining: $80.00             │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘

Set Budget Modal:
┌─────────────────────────────────────┐
│  Set Budget                         │
├─────────────────────────────────────┤
│  Monthly Budget Amount: [____]     │
│                                     │
│  Category:                         │
│  [🍴] [🚗] [📄] [🛒]              │
│  [🎬] [❤️] [🎓] [•••]            │
│                                     │
│  [Cancel]  [Set Budget]            │
└─────────────────────────────────────┘
```

---

## 📈 Insights Screen

```
┌─────────────────────────────────────┐
│  Insights                           │
├─────────────────────────────────────┤
│  💡 Smart Insight                   │
│  "You spent 35% on Food this month" │
├─────────────────────────────────────┤
│  ⚠️ Budget Status                   │
│  "Warning: 1 budget exceeded"       │
├─────────────────────────────────────┤
│  📊 Spending by Category            │
│  [Pie Chart]                        │
│  • Food: 35%                        │
│  • Transport: 20%                   │
│  • Shopping: 25%                    │
│  • Bills: 15%                       │
│  • Other: 5%                        │
├─────────────────────────────────────┤
│  📋 Detailed Breakdown              │
│  • Food      $450.00    35%        │
│  • Shopping  $320.00    25%        │
│  • Transport $256.00    20%        │
├─────────────────────────────────────┤
│  💡 Smart Tips                      │
│  ✓ Track daily expenses             │
│  ✓ Set realistic budgets            │
│  ✓ Review spending weekly           │
└─────────────────────────────────────┘
```

---

## 👤 Profile Screen

```
┌─────────────────────────────────────┐
│  Profile                            │
├─────────────────────────────────────┤
│       👤                            │
│  FinTrack Pro User                  │
│  user@fintrackpro.com              │
├─────────────────────────────────────┤
│  Account Overview                   │
│  ┌──────────┬──────────┬─────────┐ │
│  │ Balance  │ Trans.   │ Budgets │ │
│  │ $1,234   │   45     │    5    │ │
│  └──────────┴──────────┴─────────┘ │
├─────────────────────────────────────┤
│  Settings                           │
│  🌙 Dark Mode          [Toggle]    │
│  🔔 Notifications           >      │
│  🔒 Privacy & Security      >      │
│  📥 Export Data             >      │
├─────────────────────────────────────┤
│  🗑️ Clear All Data                 │
├─────────────────────────────────────┤
│  FinTrack Pro v1.0.0               │
│  © 2026 FinTrack Pro               │
└─────────────────────────────────────┘
```

---

## 🗂️ Component Hierarchy

```
App
├── AppProvider (Context)
│   └── RootLayout
│       └── TabLayout
│           ├── Dashboard
│           │   ├── WalletCard
│           │   ├── SummaryCards
│           │   ├── QuickActions
│           │   ├── SpendingChart
│           │   └── RecentTransactions
│           │
│           ├── Transactions
│           │   ├── TransactionCard (List)
│           │   └── AddTransactionModal
│           │       ├── Input
│           │       ├── Button
│           │       └── CategoryGrid
│           │
│           ├── Budget
│           │   ├── BudgetCard (List)
│           │   └── SetBudgetModal
│           │       ├── Input
│           │       ├── Button
│           │       └── CategoryGrid
│           │
│           ├── Insights
│           │   ├── InsightCard
│           │   ├── PieChart
│           │   ├── BreakdownList
│           │   └── TipsCard
│           │
│           └── Profile
│               ├── Avatar
│               ├── StatsCard
│               ├── SettingsCard
│               └── DangerCard
```

---

## 📦 Data Flow

```
User Action
    │
    ▼
UI Component
    │
    ▼
Context Method
    │
    ├──> Update State
    │
    └──> AsyncStorage
         (Persist Data)
    │
    ▼
State Updated
    │
    ▼
UI Re-renders
```

---

## 🎨 UI Components Library

### Cards
- `Card` - Base card component
- `WalletCard` - Wallet balance display
- `SummaryCards` - Income/Expense summary
- `TransactionCard` - Transaction item
- `BudgetCard` - Budget item
- `InsightCard` - Insight message

### Inputs
- `Input` - Text input with label
- `Button` - Primary/Secondary button
- `CategoryGrid` - Category selector

### Display
- `EmptyState` - Empty state message
- `LoadingSpinner` - Loading indicator
- `SpendingChart` - Bar chart
- `PieChart` - Pie chart

### Navigation
- `TabBarIcon` - Tab bar icons

---

## 🔄 State Management

```
AppContext
├── State
│   ├── balance: number
│   ├── transactions: Transaction[]
│   ├── budgets: Budget[]
│   ├── categories: Category[]
│   └── isDarkMode: boolean
│
└── Methods
    ├── addTransaction()
    ├── deleteTransaction()
    ├── addBudget()
    ├── updateBudget()
    ├── addCategory()
    ├── addMoney()
    ├── toggleDarkMode()
    └── loadData()
```

---

## 💾 Data Storage

```
AsyncStorage Keys:
├── @balance          → number
├── @transactions     → Transaction[]
├── @budgets          → Budget[]
├── @categories       → Category[]
└── @isDarkMode       → boolean
```

---

## 🎯 Feature Matrix

| Feature | Dashboard | Transactions | Budget | Insights | Profile |
|---------|-----------|--------------|--------|----------|---------|
| View Balance | ✅ | ❌ | ❌ | ❌ | ✅ |
| Add Money | ✅ | ❌ | ❌ | ❌ | ❌ |
| Add Transaction | ❌ | ✅ | ❌ | ❌ | ❌ |
| View Transactions | ✅ | ✅ | ❌ | ❌ | ❌ |
| Filter Transactions | ❌ | ✅ | ❌ | ❌ | ❌ |
| Set Budget | ❌ | ❌ | ✅ | ❌ | ❌ |
| View Budgets | ❌ | ❌ | ✅ | ❌ | ❌ |
| View Charts | ✅ | ❌ | ❌ | ✅ | ❌ |
| View Insights | ❌ | ❌ | ❌ | ✅ | ❌ |
| Dark Mode | ❌ | ❌ | ❌ | ❌ | ✅ |
| Settings | ❌ | ❌ | ❌ | ❌ | ✅ |

---

**FinTrack Pro v1.0.0** - App Structure Guide
