import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  RefreshControl,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { EmptyState } from '../../components/common/EmptyState';
import { Loading } from '../../components/common/Loading';
import { TransactionDayGroup } from '../../components/transaction/TransactionDayGroup';
import { TransactionItem } from '../../components/transaction/TransactionItem';
import { useStatisticsStore } from '../../store/statisticsStore';
import { useTransactionStore } from '../../store/transactionStore';
import { colors, spacing } from '../../theme';
import { Transaction } from '../../types/transaction';
import { formatAmount, formatMonthChinese } from '../../utils/format';

export function HomeScreen({ navigation }: any) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);

  const {
    transactions,
    isLoading,
    isRefreshing,
    fetchTransactions,
    refreshTransactions,
  } = useTransactionStore();
  const { monthlySummary, fetchMonthlySummary } = useStatisticsStore();

  const query = useMemo(() => ({ year, month }), [year, month]);

  const loadData = useCallback(async () => {
    try {
      await Promise.all([
        fetchTransactions(query),
        fetchMonthlySummary(year, month),
      ]);
    } catch (error: any) {
      Alert.alert('Load failed', error?.message ?? 'Please try again.');
    }
  }, [fetchMonthlySummary, fetchTransactions, month, query, year]);

  useEffect(() => {
    loadData().catch(() => undefined);
  }, [loadData]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadData().catch(() => undefined);
    });

    return unsubscribe;
  }, [loadData, navigation]);

  const handleRefresh = useCallback(async () => {
    try {
      await Promise.all([
        refreshTransactions(query),
        fetchMonthlySummary(year, month),
      ]);
    } catch (error: any) {
      Alert.alert('Refresh failed', error?.message ?? 'Please try again.');
    }
  }, [fetchMonthlySummary, month, query, refreshTransactions, year]);

  const changeMonth = (delta: number) => {
    let nextMonth = month + delta;
    let nextYear = year;

    if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    } else if (nextMonth < 1) {
      nextMonth = 12;
      nextYear -= 1;
    }

    setYear(nextYear);
    setMonth(nextMonth);
  };

  const sections = useMemo(() => {
    const grouped: Record<
      string,
      { income: number; expense: number; data: Transaction[] }
    > = {};

    transactions.forEach((transaction) => {
      if (!grouped[transaction.date]) {
        grouped[transaction.date] = { income: 0, expense: 0, data: [] };
      }

      grouped[transaction.date].data.push(transaction);

      if (transaction.type === 'income') {
        grouped[transaction.date].income += Number(transaction.amount);
      } else {
        grouped[transaction.date].expense += Number(transaction.amount);
      }
    });

    return Object.entries(grouped)
      .sort(([left], [right]) => right.localeCompare(left))
      .map(([date, group]) => ({
        date,
        income: group.income,
        expense: group.expense,
        data: group.data,
      }));
  }, [transactions]);

  if (isLoading && transactions.length === 0) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1F5EFF', '#4B7BFF', '#7BA1FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.monthSelector}>
          <TouchableOpacity
            activeOpacity={0.8}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            onPress={() => changeMonth(-1)}
            style={styles.monthArrow}
          >
            <MaterialDesignIcons
              color="rgba(255,255,255,0.9)"
              name="chevron-left"
              size={26}
            />
          </TouchableOpacity>

          <View style={styles.monthCenter}>
            <Text style={styles.monthText}>{formatMonthChinese(year, month)}</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            onPress={() => changeMonth(1)}
            style={styles.monthArrow}
          >
            <MaterialDesignIcons
              color="rgba(255,255,255,0.9)"
              name="chevron-right"
              size={26}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryMainRow}>
            <View style={styles.summaryMainItem}>
              <View style={styles.summaryIconWrap}>
                <MaterialDesignIcons
                  color={colors.income}
                  name="arrow-down-circle"
                  size={18}
                />
              </View>
              <View>
                <Text style={styles.summaryLabel}>Income</Text>
                <Text style={[styles.summaryAmount, { color: colors.income }]}>
                  {formatAmount(monthlySummary?.income || 0)}
                </Text>
              </View>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryMainItem}>
              <View style={styles.summaryIconWrap}>
                <MaterialDesignIcons
                  color={colors.expense}
                  name="arrow-up-circle"
                  size={18}
                />
              </View>
              <View>
                <Text style={styles.summaryLabel}>Expense</Text>
                <Text style={[styles.summaryAmount, { color: colors.expense }]}>
                  {formatAmount(monthlySummary?.expense || 0)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>Balance</Text>
            <Text style={styles.balanceAmount}>
              {formatAmount(monthlySummary?.balance || 0)}
            </Text>
          </View>
        </View>
      </LinearGradient>

      <SectionList
        contentContainerStyle={[
          styles.listContent,
          sections.length === 0 && styles.emptyList,
        ]}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <EmptyState
            title="No transactions yet"
            subtitle="Tap the button in the lower-right corner to add one."
          />
        }
        refreshControl={
          <RefreshControl
            colors={[colors.primary]}
            onRefresh={() => {
              handleRefresh().catch(() => undefined);
            }}
            refreshing={isRefreshing}
          />
        }
        renderItem={({ item, index, section }) => (
          <TransactionItem
            isFirst={index === 0}
            isLast={index === section.data.length - 1}
            item={item}
            onPress={(transaction) =>
              navigation.navigate('TransactionDetail', { transaction })
            }
          />
        )}
        renderSectionHeader={({ section }) => (
          <TransactionDayGroup
            date={section.date}
            expense={section.expense}
            income={section.income}
          />
        )}
        sections={sections}
        stickySectionHeadersEnabled={false}
      />

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('AddTransaction')}
        style={styles.fab}
      >
        <LinearGradient
          colors={['#1F5EFF', '#4B7BFF']}
          style={styles.fabGradient}
        >
          <MaterialDesignIcons color={colors.white} name="plus" size={28} />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.xl,
    paddingBottom: 40,
    paddingHorizontal: spacing.lg,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  monthArrow: {
    padding: 4,
  },
  monthCenter: {
    marginHorizontal: spacing.md,
  },
  monthText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 1,
  },
  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    shadowColor: '#1F5EFF',
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  summaryMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryMainItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  summaryIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F4F7FB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.sm,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
  },
  balanceLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  balanceAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  emptyList: {
    flexGrow: 1,
  },
  listContent: {
    paddingTop: spacing.sm,
    paddingBottom: 96,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    shadowColor: '#1F5EFF',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
