import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Modal, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { WalletCard } from '@/components/dashboard/WalletCard';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { SpendingChart } from '@/components/dashboard/SpendingChart';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { calculateTotalIncome, calculateTotalExpense, getWeeklySpending } from '@/utils/helpers';
import { Colors } from '@/constants/Colors';

export default function DashboardScreen() {
  const router = useRouter();
  const { balance, transactions, addMoney, isDarkMode } = useApp();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const [modalVisible, setModalVisible] = useState(false);
  const [amount, setAmount] = useState('');

  const totalIncome = calculateTotalIncome(transactions);
  const totalExpense = calculateTotalExpense(transactions);
  const weeklyData = getWeeklySpending(transactions);

  const handleAddMoney = async () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }

    await addMoney(value);
    setAmount('');
    setModalVisible(false);
    Alert.alert('Success', `$${value.toFixed(2)} added to your wallet`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <WalletCard balance={balance} onAddMoney={() => setModalVisible(true)} />
          <SummaryCards income={totalIncome} expense={totalExpense} />
          <QuickActions isDarkMode={isDarkMode} />
          <SpendingChart data={weeklyData} />
          <RecentTransactions 
            transactions={transactions} 
            onViewAll={() => router.push('/transactions')}
          />
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContent}>
            <Input
              label="Add Money to Wallet"
              value={amount}
              onChangeText={setAmount}
              placeholder="Enter amount"
              keyboardType="numeric"
              icon="dollar"
            />
            <View style={styles.modalButtons}>
              <Button title="Cancel" onPress={() => setModalVisible(false)} variant="secondary" />
              <View style={styles.buttonSpacer} />
              <Button title="Add" onPress={handleAddMoney} />
            </View>
          </Card>
        </View>
      </Modal>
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    padding: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: 16,
  },
  buttonSpacer: {
    width: 12,
  },
});
