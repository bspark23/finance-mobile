import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/Colors';

interface QuickActionsProps {
  isDarkMode?: boolean;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ isDarkMode = false }) => {
  const router = useRouter();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const actions = [
    { icon: 'plus', label: 'Add Transaction', route: '/transactions', color: colors.primary },
    { icon: 'pie-chart', label: 'Set Budget', route: '/budget', color: '#FF6B6B' },
    { icon: 'bar-chart', label: 'View Insights', route: '/insights', color: '#4ECDC4' },
  ];

  return (
    <Card style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Quick Actions</Text>
      <View style={styles.actionsRow}>
        {actions.map((action, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.actionButton, { backgroundColor: action.color + '15' }]}
            onPress={() => router.push(action.route as any)}
          >
            <FontAwesome name={action.icon as any} size={24} color={action.color} />
            <Text style={[styles.actionLabel, { color: colors.text }]}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    aspectRatio: 1,
    marginHorizontal: 4,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
});
