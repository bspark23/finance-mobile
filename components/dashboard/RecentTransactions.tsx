import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';
import { Transaction } from '@/types';
import { formatCurrency, formatDate } from '@/utils/helpers';
import { Colors } from '@/constants/Colors';
import { useApp } from '@/context/AppContext';
import { ALL_CATEGORIES } from '@/constants/categories';

interface RecentTransactionsProps {
  transactions: Transaction[];
  onViewAll: () => void;
}

export const RecentTransactions: React.FC<RecentTransactionsProps> = ({ transactions, onViewAll }) => {
  const { isDarkMode } = useApp();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const recentTransactions = transactions.slice(0, 5);

  const getCategoryIcon = (category: string) => {
    const cat = ALL_CATEGORIES.find(c => c.name === category);
    return cat?.icon || 'circle';
  };

  const getCategoryColor = (category: string) => {
    const cat = ALL_CATEGORIES.find(c => c.name === category);
    return cat?.color || colors.textSecondary;
  };

  const renderItem = ({ item }: { item: Transaction }) => (
    <View style={styles.transactionItem}>
      <View style={[styles.iconContainer, { backgroundColor: getCategoryColor(item.category) + '20' }]}>
        <FontAwesome name={getCategoryIcon(item.category) as any} size={20} color={getCategoryColor(item.category)} />
      </View>
      <View style={styles.details}>
        <Text style={[styles.category, { color: colors.text }]}>{item.category}</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>{item.description}</Text>
      </View>
      <View style={styles.amountContainer}>
        <Text style={[styles.amount, { color: item.type === 'income' ? colors.income : colors.expense }]}>
          {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
        </Text>
        <Text style={[styles.date, { color: colors.textSecondary }]}>{formatDate(item.date)}</Text>
      </View>
    </View>
  );

  return (
    <Card style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Recent Transactions</Text>
        <TouchableOpacity onPress={onViewAll}>
          <Text style={[styles.viewAll, { color: colors.primary }]}>View All</Text>
        </TouchableOpacity>
      </View>
      {recentTransactions.length > 0 ? (
        <FlatList
          data={recentTransactions}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      ) : (
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No transactions yet</Text>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  viewAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  category: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    fontSize: 12,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
  },
  emptyText: {
    textAlign: 'center',
    paddingVertical: 20,
  },
});
