import React from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity, Switch, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/Colors';
import { formatCurrency } from '@/utils/helpers';

export default function ProfileScreen() {
  const router = useRouter();
  const { balance, transactions, budgets, isDarkMode, toggleDarkMode, loadData } = useApp();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.setItem('isLoggedIn', 'false');
            router.replace('/login');
          },
        },
      ]
    );
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to clear all data? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('balance');
            await AsyncStorage.removeItem('transactions');
            await AsyncStorage.removeItem('budgets');
            await AsyncStorage.removeItem('categories');
            await loadData();
            Alert.alert('Success', 'All data has been cleared');
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
              <FontAwesome name="user" size={40} color="#FFFFFF" />
            </View>
            <Text style={[styles.name, { color: colors.text }]}>FinTrack Pro User</Text>
            <Text style={[styles.email, { color: colors.textSecondary }]}>user@fintrackpro.com</Text>
          </View>

          <Card style={styles.statsCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Account Overview</Text>
            <View style={styles.statRow}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.primary }]}>{formatCurrency(balance)}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Balance</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{transactions.length}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Transactions</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{budgets.length}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Budgets</Text>
              </View>
            </View>
          </Card>

          <Card style={styles.settingsCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
            
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <FontAwesome name="moon-o" size={20} color={colors.text} />
                <Text style={[styles.settingText, { color: colors.text }]}>Dark Mode</Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={toggleDarkMode}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <FontAwesome name="bell-o" size={20} color={colors.text} />
                <Text style={[styles.settingText, { color: colors.text }]}>Notifications</Text>
              </View>
              <FontAwesome name="chevron-right" size={16} color={colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <FontAwesome name="lock" size={20} color={colors.text} />
                <Text style={[styles.settingText, { color: colors.text }]}>Privacy & Security</Text>
              </View>
              <FontAwesome name="chevron-right" size={16} color={colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <FontAwesome name="download" size={20} color={colors.text} />
                <Text style={[styles.settingText, { color: colors.text }]}>Export Data</Text>
              </View>
              <FontAwesome name="chevron-right" size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          </Card>

          <Card style={styles.dangerCard}>
            <TouchableOpacity style={styles.dangerButton} onPress={handleClearData}>
              <FontAwesome name="trash" size={20} color={colors.danger} />
              <Text style={[styles.dangerText, { color: colors.danger }]}>Clear All Data</Text>
            </TouchableOpacity>
          </Card>

          <View style={styles.footer}>
            <Text style={[styles.version, { color: colors.textSecondary }]}>FinTrack Pro v1.0.0</Text>
            <Text style={[styles.copyright, { color: colors.textSecondary }]}>© 2026 FinTrack Pro</Text>
          </View>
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
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
  },
  statsCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  settingsCard: {
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 16,
    marginLeft: 16,
  },
  dangerCard: {
    marginBottom: 24,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  dangerText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  version: {
    fontSize: 12,
    marginBottom: 4,
  },
  copyright: {
    fontSize: 12,
  },
});
