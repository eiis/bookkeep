import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatDateChinese, getWeekDay, isToday } from '../../utils/format';
import { colors, spacing } from '../../theme';

interface TransactionDayGroupProps {
  date: string;
  income: number;
  expense: number;
}

export function TransactionDayGroup({
  date,
  income,
  expense,
}: TransactionDayGroupProps) {
  const dateLabel = isToday(date) ? '今天' : formatDateChinese(date);
  const weekDay = isToday(date) ? '' : ` ${getWeekDay(date)}`;

  return (
    <View style={styles.container}>
      <Text style={styles.date}>
        {dateLabel}
        <Text style={styles.weekDay}>{weekDay}</Text>
      </Text>
      <View style={styles.summary}>
        {income > 0 && (
          <Text style={styles.summaryText}>
            收入 <Text style={styles.incomeAmount}>¥{income.toFixed(2)}</Text>
          </Text>
        )}
        {expense > 0 && (
          <Text style={styles.summaryText}>
            支出 <Text style={styles.expenseAmount}>¥{expense.toFixed(2)}</Text>
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md + 4,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  weekDay: {
    fontWeight: '400',
    color: colors.textSecondary,
  },
  summary: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  summaryText: {
    fontSize: 12,
    color: colors.textLight,
  },
  incomeAmount: {
    color: colors.income,
    fontWeight: '500',
  },
  expenseAmount: {
    color: colors.expense,
    fontWeight: '500',
  },
});
