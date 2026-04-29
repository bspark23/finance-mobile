import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity, FlatList, Modal, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Budget } from '@/types';
import { formatCurrency } from '@/utils/helpers';
import { Colors } from '@/constants/Colors';
import { EXPENSE_CATEGORIES } from '@/constants/categories';

export default function BudgetScreen() {
  const { budgets, addBudget, isDarkMode } = useApp();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const [modalVisible, setModalVisible] = useState(false);
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleAddBudget = async () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }

    if (!selectedCategory) {
      Alert.alert('Select Category', 'Please select a category');
      return;
    }

    const existingBudget = budgets.find(b => b.category === selectedCategory);
    if (existingBudget) {
      Alert.alert('Budget Exists', 'A budget for this category already exists');
      return;
    }

    await addBudget({
      category: selectedCategory,
      amount: value,
    });

    setAmount('');
    setSelectedCategory('');
    setModalVisible(false);
    Alert.alert('Success', 'Budget added successfully');
  };

  const renderBudget = ({ item }: { item: Budget }) => {
    const percentage = (item.spent / item.amount) * 100;
    const isOverBudget = percentage > 100;
    const remaining = item.amount - item.spent;

    const category = EXPENSE_CATEGORIES.find(c => c.name === item.category);

    return (
      <Card style={styles.budgetCard}>
        <View style={styles.budgetHeader}>
          <View style={styles.budgetInfo}>
            <View style={[styles.categoryIcon, { backgroundColor: category?.color + '20' }]}>
              <FontAwesome name={category?.icon as any} size={24} color={category?.color} />
            </View>
            <View style={styles.budgetText}>
              <Text style={[styles.budgetCategory, { color: colors.text }]}>{item.category}</Text>
              <Text style={[styles.budgetAmount, { color: colors.textSecondary }]}>
                {formatCurrency(item.spent)} of {formatCurrency(item.amount)}
              </Text>
            </View>
          </View>
          {isOverBudget && (
            <View style={[styles.warningBadge, { backgroundColor: colors.danger }]}>
              <FontAwesome name="exclamation" size={16} color="#FFFFFF" />
            </View>
          )}
        </View>

        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min(percentage, 100)}%`,
                  backgroundColor: isOverBudget ? colors.danger : colors.primary,
                },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: isOverBudget ? colors.danger : colors.textSecondary }]}>
            {percentage.toFixed(0)}%
          </Text>
        </View>

        <View style={styles.budgetFooter}>
          <Text style={[styles.remainingLabel, { color: colors.textSecondary }]}>
            {isOverBudget ? 'Over budget' : 'Remaining'}
          </Text>
          <Text style={[styles.remainingAmount, { color: isOverBudget ? colors.danger : colors.income }]}>
            {formatCurrency(Math.abs(remaining))}
          </Text>
        </View>
      </Card>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Budgets</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={[styles.addButton, { backgroundColor: colors.primary }]}>
          <FontAwesome name="plus" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {budgets.length > 0 ? (
        <FlatList
          data={budgets}
          renderItem={renderBudget}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState
          icon="pie-chart"
          title="No Budgets"
          message="Set budgets to track your spending limits"
        />
      )}

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <ScrollView contentContainerStyle={styles.modalScroll}>
            <Card style={styles.modalContent}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Set Budget</Text>

              <Input
                label="Monthly Budget Amount"
                value={amount}
                onChangeText={setAmount}
                placeholder="0.00"
                keyboardType="numeric"
                icon="dollar"
              />

              <Text style={[styles.categoryLabel, { color: colors.text }]}>Category</Text>
              <View style={styles.categoryGrid}>
                {EXPENSE_CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => setSelectedCategory(cat.name)}
                    style={[
                      styles.categoryItem,
                      { borderColor: colors.border },
                      selectedCategory === cat.name && { backgroundColor: cat.color, borderColor: cat.color }
                    ]}
                  >
                    <FontAwesome 
                      name={cat.icon as any} 
                      size={24} 
                      color={selectedCategory === cat.name ? '#FFFFFF' : cat.color} 
                    />
                    <Text style={[
                      styles.categoryName,
                      { color: colors.text },
                      selectedCategory === cat.name && { color: '#FFFFFF' }
                    ]}>
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.modalButtons}>
                <Button title="Cancel" onPress={() => setModalVisible(false)} variant="secondary" />
                <View style={styles.buttonSpacer} />
                <Button title="Set Budget" onPress={handleAddBudget} />
              </View>
            </Card>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 20,
    paddingTop: 0,
  },
  budgetCard: {
    marginBottom: 16,
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  budgetInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  budgetText: {
    flex: 1,
  },
  budgetCategory: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  budgetAmount: {
    fontSize: 14,
  },
  warningBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressBar: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 12,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    width: 45,
    textAlign: 'right',
  },
  budgetFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  remainingLabel: {
    fontSize: 14,
  },
  remainingAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    padding: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  categoryItem: {
    width: '30%',
    aspectRatio: 1,
    margin: '1.5%',
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 12,
    marginTop: 8,
    fontWeight: '500',
  },
  modalButtons: {
    flexDirection: 'row',
  },
  buttonSpacer: {
    width: 12,
  },
});
