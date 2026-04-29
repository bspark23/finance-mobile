import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/Colors';
import { useApp } from '@/context/AppContext';

interface SpendingChartProps {
  data: number[];
}

const screenWidth = Dimensions.get('window').width;

export const SpendingChart: React.FC<SpendingChartProps> = ({ data }) => {
  const { isDarkMode } = useApp();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{ data: data.length > 0 ? data : [0, 0, 0, 0, 0, 0, 0] }],
  };

  return (
    <Card style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Weekly Spending</Text>
      <LineChart
        data={chartData}
        width={screenWidth - 64}
        height={200}
        chartConfig={{
          backgroundColor: colors.card,
          backgroundGradientFrom: colors.card,
          backgroundGradientTo: colors.card,
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
          labelColor: (opacity = 1) => isDarkMode ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`,
          style: { borderRadius: 16 },
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: '#10B981',
          },
        }}
        bezier
        style={styles.chart}
      />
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
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
});
