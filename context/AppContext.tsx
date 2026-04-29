import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction, Budget, Category } from '@/types';
import { ALL_CATEGORIES } from '@/constants/categories';

interface AppContextType {
  balance: number;
  transactions: Transaction[];
  budgets: Budget[];
  categories: Category[];
  isDarkMode: boolean;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  addBudget: (budget: Omit<Budget, 'id' | 'spent'>) => Promise<void>;
  updateBudget: (id: string, budget: Partial<Budget>) => Promise<void>;
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  addMoney: (amount: number) => Promise<void>;
  toggleDarkMode: () => void;
  loadData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories, setCategories] = useState<Category[]>(ALL_CATEGORIES);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [balanceData, transactionsData, budgetsData, categoriesData, themeData] = await Promise.all([
        AsyncStorage.getItem('balance'),
        AsyncStorage.getItem('transactions'),
        AsyncStorage.getItem('budgets'),
        AsyncStorage.getItem('categories'),
        AsyncStorage.getItem('isDarkMode'),
      ]);

      if (balanceData) setBalance(JSON.parse(balanceData));
      if (transactionsData) setTransactions(JSON.parse(transactionsData));
      if (budgetsData) setBudgets(JSON.parse(budgetsData));
      if (categoriesData) setCategories(JSON.parse(categoriesData));
      if (themeData) setIsDarkMode(JSON.parse(themeData));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };

    const updatedTransactions = [newTransaction, ...transactions];
    setTransactions(updatedTransactions);

    const newBalance = transaction.type === 'income' 
      ? balance + transaction.amount 
      : balance - transaction.amount;
    setBalance(newBalance);

    if (transaction.type === 'expense') {
      const updatedBudgets = budgets.map(budget => {
        if (budget.category === transaction.category) {
          return { ...budget, spent: budget.spent + transaction.amount };
        }
        return budget;
      });
      setBudgets(updatedBudgets);
      await AsyncStorage.setItem('budgets', JSON.stringify(updatedBudgets));
    }

    await AsyncStorage.setItem('transactions', JSON.stringify(updatedTransactions));
    await AsyncStorage.setItem('balance', JSON.stringify(newBalance));
  };

  const deleteTransaction = async (id: string) => {
    const updatedTransactions = transactions.filter(t => t.id !== id);
    setTransactions(updatedTransactions);
    await AsyncStorage.setItem('transactions', JSON.stringify(updatedTransactions));
  };

  const addBudget = async (budget: Omit<Budget, 'id' | 'spent'>) => {
    const newBudget: Budget = {
      ...budget,
      id: Date.now().toString(),
      spent: 0,
    };

    const updatedBudgets = [...budgets, newBudget];
    setBudgets(updatedBudgets);
    await AsyncStorage.setItem('budgets', JSON.stringify(updatedBudgets));
  };

  const updateBudget = async (id: string, budget: Partial<Budget>) => {
    const updatedBudgets = budgets.map(b => b.id === id ? { ...b, ...budget } : b);
    setBudgets(updatedBudgets);
    await AsyncStorage.setItem('budgets', JSON.stringify(updatedBudgets));
  };

  const addCategory = async (category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    };

    const updatedCategories = [...categories, newCategory];
    setCategories(updatedCategories);
    await AsyncStorage.setItem('categories', JSON.stringify(updatedCategories));
  };

  const addMoney = async (amount: number) => {
    const newBalance = balance + amount;
    setBalance(newBalance);
    await AsyncStorage.setItem('balance', JSON.stringify(newBalance));
  };

  const toggleDarkMode = async () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    await AsyncStorage.setItem('isDarkMode', JSON.stringify(newMode));
  };

  return (
    <AppContext.Provider
      value={{
        balance,
        transactions,
        budgets,
        categories,
        isDarkMode,
        addTransaction,
        deleteTransaction,
        addBudget,
        updateBudget,
        addCategory,
        addMoney,
        toggleDarkMode,
        loadData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
