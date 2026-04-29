import { Category } from '@/types';

export const EXPENSE_CATEGORIES: Category[] = [
  { id: '1', name: 'Food', icon: 'cutlery', color: '#FF6B6B', type: 'expense' },
  { id: '2', name: 'Transport', icon: 'car', color: '#4ECDC4', type: 'expense' },
  { id: '3', name: 'Bills', icon: 'file-text', color: '#FFD93D', type: 'expense' },
  { id: '4', name: 'Shopping', icon: 'shopping-cart', color: '#A8E6CF', type: 'expense' },
  { id: '5', name: 'Entertainment', icon: 'film', color: '#C7CEEA', type: 'expense' },
  { id: '6', name: 'Health', icon: 'heartbeat', color: '#FF8B94', type: 'expense' },
  { id: '7', name: 'Education', icon: 'graduation-cap', color: '#B4A7D6', type: 'expense' },
  { id: '8', name: 'Other', icon: 'ellipsis-h', color: '#95A5A6', type: 'expense' },
];

export const INCOME_CATEGORIES: Category[] = [
  { id: '9', name: 'Salary', icon: 'money', color: '#10B981', type: 'income' },
  { id: '10', name: 'Freelance', icon: 'briefcase', color: '#34D399', type: 'income' },
  { id: '11', name: 'Investment', icon: 'line-chart', color: '#6EE7B7', type: 'income' },
  { id: '12', name: 'Gift', icon: 'gift', color: '#A7F3D0', type: 'income' },
  { id: '13', name: 'Other', icon: 'plus-circle', color: '#D1FAE5', type: 'income' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
