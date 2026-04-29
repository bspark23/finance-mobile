import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/utils/helpers';
import { Colors } from '@/constants/Colors';
import { useApp } from '@/context/AppContext';

interface SummaryCardsProps {
  income: number;
  expense: number;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ income, expense }) => {
  const { isDarkMode } = useApp();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <View style={[styles.iconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
          <FontAwesome name="arrow-down" size={20} color={colors.income} />
        </View>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Income</Text>
        <Text style={[styles.amount, { color: colors.income }]}>{formatCurrency(income)}</Text>
      </Card>

      <Card style={styles.card}>
        <View style={[styles.iconContainer, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
          <FontAwesome name="arrow-up" size={20} color={colors.expense} />
        </View>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Expenses</Text>
        <Text style={[styles.amount, { color: colors.expense }]}>{formatCurrency(expense)}</Text>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    flex: 1,
    marginHorizontal: 6,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
