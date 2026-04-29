import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity, FlatList, Modal, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Transaction } from '@/types';
import { formatCurrency, formatDate } from '@/utils/helpers';
import { Colors } from '@/constants/Colors';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, ALL_CATEGORIES } from '@/constants/categories';

export default function TransactionsScreen() {
  const { transactions, addTransaction, isDarkMode, categories } = useApp();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const [modalVisible, setModalVisible] = useState(false);
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');

  const availableCategories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const getFilteredByDate = (trans: Transaction[]) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    switch (dateFilter) {
      case 'today':
        return trans.filter(t => new Date(t.date) >= today);
      case 'week':
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        return trans.filter(t => new Date(t.date) >= weekAgo);
      case 'month':
        const monthAgo = new Date(today);
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return trans.filter(t => new Date(t.date) >= monthAgo);
      default:
        return trans;
    }
  };

  const filteredByType = filterType === 'all' 
    ? transactions 
    : transactions.filter(t => t.type === filterType);
  
  const filteredTransactions = getFilteredByDate(filteredByType);

  const handleAddTransaction = async () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }

    if (!selectedCategory) {
      Alert.alert('Select Category', 'Please select a category');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Add Description', 'Please add a description');
      return;
    }

    await addTransaction({
      amount: value,
      category: selectedCategory,
      type,
      description: description.trim(),
      date: new Date().toISOString(),
    });

    setAmount('');
    setDescription('');
    setSelectedCategory('');
    setModalVisible(false);
    Alert.alert('Success', 'Transaction added successfully');
  };

  const getCategoryIcon = (category: string) => {
    const cat = ALL_CATEGORIES.find(c => c.name === category);
    return cat?.icon || 'circle';
  };

  const getCategoryColor = (category: string) => {
    const cat = ALL_CATEGORIES.find(c => c.name === category);
    return cat?.color || colors.textSecondary;
  };

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <Card style={styles.transactionCard}>
      <View style={styles.transactionRow}>
        <View style={[styles.iconContainer, { backgroundColor: getCategoryColor(item.category) + '20' }]}>
          <FontAwesome name={getCategoryIcon(item.category) as any} size={24} color={getCategoryColor(item.category)} />
        </View>
        <View style={styles.transactionDetails}>
          <Text style={[styles.transactionCategory, { color: colors.text }]}>{item.category}</Text>
          <Text style={[styles.transactionDescription, { color: colors.textSecondary }]}>{item.description}</Text>
          <Text style={[styles.transactionDate, { color: colors.textSecondary }]}>{formatDate(item.date)}</Text>
        </View>
        <Text style={[styles.transactionAmount, { color: item.type === 'income' ? colors.income : colors.expense }]}>
          {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
        </Text>
      </View>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Transactions</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={[styles.addButton, { backgroundColor: colors.primary }]}>
          <FontAwesome name="plus" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        {(['all', 'income', 'expense'] as const).map((filter) => (
          <TouchableOpacity
            key={filter}
            onPress={() => setFilterType(filter)}
            style={[
              styles.filterButton,
              { borderColor: colors.border },
              filterType === filter && { backgroundColor: colors.primary, borderColor: colors.primary }
            ]}
          >
            <Text style={[
              styles.filterText,
              { color: colors.text },
              filterType === filter && { color: '#FFFFFF' }
            ]}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.dateFilterContainer}>
        {(['all', 'today', 'week', 'month'] as const).map((filter) => (
          <TouchableOpacity
            key={filter}
            onPress={() => setDateFilter(filter)}
            style={[
              styles.dateFilterButton,
              { borderColor: colors.border },
              dateFilter === filter && { backgroundColor: colors.secondary, borderColor: colors.secondary }
            ]}
          >
            <Text style={[
              styles.dateFilterText,
              { color: colors.textSecondary },
              dateFilter === filter && { color: '#FFFFFF', fontWeight: '600' }
            ]}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredTransactions.length > 0 ? (
        <FlatList
          data={filteredTransactions}
          renderItem={renderTransaction}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState
          icon="list"
          title="No Transactions"
          message="Start adding transactions to track your finances"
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
              <Text style={[styles.modalTitle, { color: colors.text }]}>Add Transaction</Text>

              <View style={styles.typeSelector}>
                <TouchableOpacity
                  onPress={() => setType('expense')}
                  style={[
                    styles.typeButton,
                    { borderColor: colors.border },
                    type === 'expense' && { backgroundColor: colors.expense, borderColor: colors.expense }
                  ]}
                >
                  <Text style={[styles.typeText, { color: colors.text }, type === 'expense' && { color: '#FFFFFF' }]}>
                    Expense
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setType('income')}
                  style={[
                    styles.typeButton,
                    { borderColor: colors.border },
                    type === 'income' && { backgroundColor: colors.income, borderColor: colors.income }
                  ]}
                >
                  <Text style={[styles.typeText, { color: colors.text }, type === 'income' && { color: '#FFFFFF' }]}>
                    Income
                  </Text>
                </TouchableOpacity>
              </View>

              <Input
                label="Amount"
                value={amount}
                onChangeText={setAmount}
                placeholder="0.00"
                keyboardType="numeric"
                icon="dollar"
              />

              <Input
                label="Description"
                value={description}
                onChangeText={setDescription}
                placeholder="Enter description"
                icon="pencil"
              />

              <Text style={[styles.categoryLabel, { color: colors.text }]}>Category</Text>
              <View style={styles.categoryGrid}>
                {availableCategories.map((cat) => (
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
                <Button title="Add" onPress={handleAddTransaction} />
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
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  dateFilterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  dateFilterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  dateFilterText: {
    fontSize: 12,
  },
  list: {
    padding: 20,
    paddingTop: 0,
  },
  transactionCard: {
    marginBottom: 12,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionCategory: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  transactionDescription: {
    fontSize: 14,
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: 'bold',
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
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  typeText: {
    fontSize: 16,
    fontWeight: '600',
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
