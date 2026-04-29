import React from 'react';
import { View, ScrollView, StyleSheet, Text, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { FontAwesome } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { getSpendingByCategory, getInsightMessage, formatCurrency, getMonthlyBudgetStatus } from '@/utils/helpers';
import { Colors } from '@/constants/Colors';
import { ALL_CATEGORIES } from '@/constants/categories';

const screenWidth = Dimensions.get('window').width;

export default function InsightsScreen() {
  const { transactions, budgets, isDarkMode } = useApp();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const spendingData = getSpendingByCategory(transactions);
  const insightMessage = getInsightMessage(transactions);
  const budgetStatus = getMonthlyBudgetStatus(budgets, transactions);

  const getCategoryColor = (category: string) => {
    const cat = ALL_CATEGORIES.find(c => c.name === category);
    return cat?.color || colors.textSecondary;
  };

  const pieData = spendingData.map((item) => ({
    name: item.category,
    amount: item.amount,
    color: getCategoryColor(item.category),
    legendFontColor: isDarkMode ? '#9CA3AF' : '#6B7280',
    legendFontSize: 12,
  }));

  if (transactions.filter(t => t.type === 'expense').length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Insights</Text>
        </View>
        <EmptyState
          icon="bar-chart"
          title="No Insights Yet"
          message="Add some expenses to see your spending insights"
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>Insights</Text>

          <Card style={styles.insightCard}>
            <View style={[styles.insightIcon, { backgroundColor: colors.primary + '20' }]}>
              <FontAwesome name="lightbulb-o" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.insightText, { color: colors.text }]}>{insightMessage}</Text>
          </Card>

          {budgetStatus && (
            <Card style={styles.budgetStatusCard}>
              <View style={[styles.insightIcon, { backgroundColor: budgetStatus.includes('Warning') ? colors.danger + '20' : colors.success + '20' }]}>
                <FontAwesome 
                  name={budgetStatus.includes('Warning') ? 'exclamation-triangle' : 'check-circle'} 
                  size={24} 
                  color={budgetStatus.includes('Warning') ? colors.danger : colors.success} 
                />
              </View>
              <Text style={[styles.insightText, { color: colors.text }]}>{budgetStatus}</Text>
            </Card>
          )}

          <Card style={styles.chartCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Spending by Category</Text>
            <PieChart
              data={pieData}
              width={screenWidth - 64}
              height={220}
              chartConfig={{
                color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
              }}
              accessor="amount"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </Card>

          <Card style={styles.breakdownCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Detailed Breakdown</Text>
            {spendingData.map((item, index) => (
              <View key={index} style={styles.breakdownItem}>
                <View style={styles.breakdownLeft}>
                  <View style={[styles.colorDot, { backgroundColor: getCategoryColor(item.category) }]} />
                  <Text style={[styles.breakdownCategory, { color: colors.text }]}>{item.category}</Text>
                </View>
                <View style={styles.breakdownRight}>
                  <Text style={[styles.breakdownAmount, { color: colors.text }]}>
                    {formatCurrency(item.amount)}
                  </Text>
                  <Text style={[styles.breakdownPercentage, { color: colors.textSecondary }]}>
                    {item.percentage.toFixed(1)}%
                  </Text>
                </View>
              </View>
            ))}
          </Card>

          <Card style={styles.tipsCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Smart Tips</Text>
            <View style={styles.tipItem}>
              <FontAwesome name="check-circle" size={20} color={colors.primary} />
              <Text style={[styles.tipText, { color: colors.textSecondary }]}>
                Track daily expenses to stay within budget
              </Text>
            </View>
            <View style={styles.tipItem}>
              <FontAwesome name="check-circle" size={20} color={colors.primary} />
              <Text style={[styles.tipText, { color: colors.textSecondary }]}>
                Set realistic budgets for each category
              </Text>
            </View>
            <View style={styles.tipItem}>
              <FontAwesome name="check-circle" size={20} color={colors.primary} />
              <Text style={[styles.tipText, { color: colors.textSecondary }]}>
                Review your spending patterns weekly
              </Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  budgetStatusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  insightText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  chartCard: {
    marginBottom: 20,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  breakdownCard: {
    marginBottom: 20,
  },
  breakdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  breakdownLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  breakdownCategory: {
    fontSize: 16,
    fontWeight: '500',
  },
  breakdownRight: {
    alignItems: 'flex-end',
  },
  breakdownAmount: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  breakdownPercentage: {
    fontSize: 12,
  },
  tipsCard: {
    marginBottom: 20,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    marginLeft: 12,
    lineHeight: 20,
  },
});
