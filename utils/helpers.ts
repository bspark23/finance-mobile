import { Transaction, SpendingInsight } from '@/types';

export const formatCurrency = (amount: number): string => {
  return `$${amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
};

export const formatDate = (date: string): string => {
  const d = new Date(date);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (d.toDateString() === today.toDateString()) {
    return 'Today';
  } else if (d.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  } else {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
};

export const getMonthName = (date: Date): string => {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

export const calculateTotalIncome = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateTotalExpense = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getSpendingByCategory = (transactions: Transaction[]): SpendingInsight[] => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const total = calculateTotalExpense(transactions);

  const categoryMap = expenses.reduce((acc, t) => {
    if (!acc[t.category]) {
      acc[t.category] = 0;
    }
    acc[t.category] += t.amount;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(categoryMap)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: (amount / total) * 100,
      trend: 'stable' as const,
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const getWeeklySpending = (transactions: Transaction[]): number[] => {
  const today = new Date();
  const weekData = Array(7).fill(0);

  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      const transactionDate = new Date(t.date);
      const daysDiff = Math.floor((today.getTime() - transactionDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff >= 0 && daysDiff < 7) {
        weekData[6 - daysDiff] += t.amount;
      }
    });

  return weekData;
};

export const getInsightMessage = (transactions: Transaction[]): string => {
  const spending = getSpendingByCategory(transactions);
  
  if (spending.length === 0) {
    return "Start tracking your expenses to get insights!";
  }

  const topCategory = spending[0];
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  
  const thisWeekExpenses = transactions
    .filter(t => t.type === 'expense' && new Date(t.date) >= weekAgo)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const lastWeekStart = new Date(weekAgo);
  lastWeekStart.setDate(lastWeekStart.getDate() - 7);
  
  const lastWeekExpenses = transactions
    .filter(t => {
      const date = new Date(t.date);
      return t.type === 'expense' && date >= lastWeekStart && date < weekAgo;
    })
    .reduce((sum, t) => sum + t.amount, 0);
  
  if (lastWeekExpenses > 0) {
    const change = ((thisWeekExpenses - lastWeekExpenses) / lastWeekExpenses) * 100;
    if (change > 10) {
      return `You spent ${Math.abs(change).toFixed(0)}% more on ${topCategory.category} this week`;
    } else if (change < -10) {
      return `Great! You spent ${Math.abs(change).toFixed(0)}% less this week`;
    }
  }
  
  return `You spent ${topCategory.percentage.toFixed(0)}% on ${topCategory.category} this month`;
};

export const getMonthlyBudgetStatus = (budgets: any[], transactions: Transaction[]): string => {
  if (budgets.length === 0) return '';
  
  const overBudget = budgets.filter(b => b.spent > b.amount);
  if (overBudget.length > 0) {
    return `Warning: ${overBudget.length} budget${overBudget.length > 1 ? 's' : ''} exceeded`;
  }
  
  const nearLimit = budgets.filter(b => (b.spent / b.amount) > 0.8 && b.spent <= b.amount);
  if (nearLimit.length > 0) {
    return `${nearLimit.length} budget${nearLimit.length > 1 ? 's' : ''} near limit`;
  }
  
  return 'All budgets on track';
};
