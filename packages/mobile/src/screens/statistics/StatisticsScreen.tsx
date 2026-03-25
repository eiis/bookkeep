import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Dimensions,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { LineChart } from 'react-native-chart-kit';
import { CategoryIcon } from '../../components/category/CategoryIcon';
import { EmptyState } from '../../components/common/EmptyState';
import { Loading } from '../../components/common/Loading';
import { useStatisticsStore } from '../../store/statisticsStore';
import { colors, spacing, typography } from '../../theme';
import { formatAmount, formatMonthChinese } from '../../utils/format';

const screenWidth = Dimensions.get('window').width;
const chartWidth = Math.max(screenWidth - spacing.md * 4, 280);

const chartConfig = {
  backgroundGradientFrom: colors.white,
  backgroundGradientTo: colors.white,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(33, 33, 33, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(117, 117, 117, ${opacity})`,
  strokeWidth: 2,
  propsForDots: {
    r: '4',
    strokeWidth: '2',
    stroke: colors.white,
  },
  propsForBackgroundLines: {
    stroke: colors.divider,
    strokeDasharray: '',
  },
};

export function StatisticsScreen() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [type, setType] = useState<'income' | 'expense'>('expense');

  const {
    monthlySummary,
    categoryBreakdown,
    yearlyTrend,
    isLoading,
    fetchMonthlySummary,
    fetchCategoryBreakdown,
    fetchYearlyTrend,
  } = useStatisticsStore();

  const loadData = useCallback(async () => {
    await Promise.all([
      fetchMonthlySummary(year, month),
      fetchCategoryBreakdown(year, month, type),
      fetchYearlyTrend(year),
    ]);
  }, [
    fetchCategoryBreakdown,
    fetchMonthlySummary,
    fetchYearlyTrend,
    month,
    type,
    year,
  ]);

  useFocusEffect(
    useCallback(() => {
      loadData().catch((error: Error) => {
        Alert.alert('Load failed', error.message);
      });
    }, [loadData]),
  );

  const changeMonth = (delta: number) => {
    let newMonth = month + delta;
    let newYear = year;

    if (newMonth > 12) {
      newMonth = 1;
      newYear += 1;
    } else if (newMonth < 1) {
      newMonth = 12;
      newYear -= 1;
    }

    setYear(newYear);
    setMonth(newMonth);
  };

  const chartData = useMemo(
    () => ({
      labels: yearlyTrend.map((item) => String(item.month)),
      datasets: [
        {
          data: yearlyTrend.map((item) => item.expense),
          color: (opacity = 1) => `rgba(244, 67, 54, ${opacity})`,
          strokeWidth: 2,
        },
        {
          data: yearlyTrend.map((item) => item.income),
          color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
          strokeWidth: 2,
        },
      ],
      legend: ['Expense', 'Income'],
    }),
    [yearlyTrend],
  );

  const handleRefresh = useCallback(async () => {
    try {
      await loadData();
    } catch (error: any) {
      Alert.alert('Refresh failed', error.message);
    }
  }, [loadData]);

  if (
    isLoading &&
    !monthlySummary &&
    categoryBreakdown.length === 0 &&
    yearlyTrend.length === 0
  ) {
    return <Loading />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={isLoading}
          onRefresh={() => {
            handleRefresh().catch(() => undefined);
          }}
          colors={[colors.primary]}
        />
      }>
      <View style={styles.headerCard}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.eyebrow}>Statistics</Text>
            <Text style={styles.headerTitle}>
              {formatMonthChinese(year, month)}
            </Text>
          </View>
          <View style={styles.monthSelector}>
            <TouchableOpacity
              style={styles.monthButton}
              onPress={() => changeMonth(-1)}>
              <MaterialDesignIcons
                name="chevron-left"
                size={20}
                color={colors.text}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.monthButton}
              onPress={() => changeMonth(1)}>
              <MaterialDesignIcons
                name="chevron-right"
                size={20}
                color={colors.text}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.summaryGrid}>
          <View style={[styles.summaryCard, styles.summaryIncome]}>
            <Text style={styles.summaryLabel}>Income</Text>
            <Text style={styles.summaryValue}>
              {formatAmount(monthlySummary?.income ?? 0)}
            </Text>
          </View>
          <View style={[styles.summaryCard, styles.summaryExpense]}>
            <Text style={styles.summaryLabel}>Expense</Text>
            <Text style={styles.summaryValue}>
              {formatAmount(monthlySummary?.expense ?? 0)}
            </Text>
          </View>
          <View style={[styles.summaryCard, styles.summaryBalance]}>
            <Text style={styles.summaryLabel}>Balance</Text>
            <Text style={styles.summaryValue}>
              {formatAmount(monthlySummary?.balance ?? 0)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Yearly trend</Text>
          <Text style={styles.sectionMeta}>{year}</Text>
        </View>
        {yearlyTrend.length === 0 ? (
          <View style={styles.emptyCard}>
            <EmptyState
              icon="chart-line"
              title="No yearly trend yet"
              subtitle="Add a few transactions and your monthly trend will show up here."
            />
          </View>
        ) : (
          <LineChart
            data={chartData}
            width={chartWidth}
            height={220}
            fromZero
            withShadow={false}
            withInnerLines={false}
            withOuterLines={false}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        )}
      </View>

      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Category breakdown</Text>
          <View style={styles.typeToggle}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'expense' && styles.typeButtonActive,
              ]}
              onPress={() => setType('expense')}>
              <Text
                style={[
                  styles.typeButtonText,
                  type === 'expense' && styles.typeButtonTextActive,
                ]}>
                Expense
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'income' && styles.typeButtonIncome,
              ]}
              onPress={() => setType('income')}>
              <Text
                style={[
                  styles.typeButtonText,
                  type === 'income' && styles.typeButtonTextActive,
                ]}>
                Income
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {categoryBreakdown.length === 0 ? (
          <View style={styles.emptyCard}>
            <EmptyState
              icon="chart-donut"
              title="Nothing to summarize yet"
              subtitle="Once you record a few entries, this section will show the category split."
            />
          </View>
        ) : (
          categoryBreakdown.map((item) => {
            const accentColor =
              type === 'expense' ? colors.expense : colors.income;
            const barWidth = `${Math.min(
              Math.max(item.percentage, item.percentage > 0 ? 8 : 0),
              100,
            )}%` as `${number}%`;

            return (
              <View key={item.categoryId} style={styles.breakdownBlock}>
                <View style={styles.breakdownRow}>
                  <View style={styles.breakdownMeta}>
                    <CategoryIcon
                      icon={item.categoryIcon}
                      size={20}
                      backgroundColor={accentColor}
                    />
                    <View style={styles.breakdownText}>
                      <Text style={styles.breakdownName}>
                        {item.categoryName}
                      </Text>
                      <Text style={styles.breakdownCaption}>
                        {item.count} items | {item.percentage.toFixed(2)}%
                      </Text>
                    </View>
                  </View>
                  <Text
                    style={[
                      styles.breakdownAmount,
                      { color: accentColor },
                    ]}>
                    {formatAmount(item.total)}
                  </Text>
                </View>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: barWidth,
                        backgroundColor: accentColor,
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  headerCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  eyebrow: {
    ...typography.caption,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  headerTitle: {
    ...typography.h2,
    color: colors.text,
    marginTop: spacing.xs,
  },
  monthSelector: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  monthButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryGrid: {
    gap: spacing.sm,
  },
  summaryCard: {
    borderRadius: 16,
    padding: spacing.md,
  },
  summaryIncome: {
    backgroundColor: '#E8F5E9',
  },
  summaryExpense: {
    backgroundColor: '#FFEBEE',
  },
  summaryBalance: {
    backgroundColor: '#E3F2FD',
  },
  summaryLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  summaryValue: {
    ...typography.h3,
    color: colors.text,
    marginTop: spacing.xs,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
  },
  sectionMeta: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  chart: {
    borderRadius: 16,
    marginLeft: -spacing.sm,
  },
  typeToggle: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: 999,
    padding: 4,
  },
  typeButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 999,
  },
  typeButtonActive: {
    backgroundColor: colors.expense,
  },
  typeButtonIncome: {
    backgroundColor: colors.income,
  },
  typeButtonText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  typeButtonTextActive: {
    color: colors.white,
  },
  emptyCard: {
    minHeight: 180,
  },
  breakdownBlock: {
    marginBottom: spacing.md,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  breakdownMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.md,
  },
  breakdownText: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  breakdownName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  breakdownCaption: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  breakdownAmount: {
    fontSize: 15,
    fontWeight: '700',
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.background,
    borderRadius: 999,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
});
