import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { formatCurrency } from '@/utils/helpers';

interface WalletCardProps {
  balance: number;
  onAddMoney: () => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({ balance, onAddMoney }) => {
  return (
    <LinearGradient
      colors={['#10B981', '#059669']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.header}>
        <Text style={styles.label}>Total Balance</Text>
        <TouchableOpacity onPress={onAddMoney} style={styles.addButton}>
          <FontAwesome name="plus" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <Text style={styles.balance}>{formatCurrency(balance)}</Text>
      <View style={styles.footer}>
        <FontAwesome name="wallet" size={20} color="rgba(255,255,255,0.8)" />
        <Text style={styles.footerText}>FinTrack Pro Wallet</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  balance: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginLeft: 8,
  },
});
