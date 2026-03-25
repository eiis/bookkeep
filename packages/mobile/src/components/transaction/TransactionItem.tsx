import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Transaction } from '../../types/transaction';
import { CategoryIcon } from '../category/CategoryIcon';
import { formatAmount } from '../../utils/format';
import { colors, spacing } from '../../theme';

interface TransactionItemProps {
  item: Transaction;
  isFirst?: boolean;
  isLast?: boolean;
  onPress: (item: Transaction) => void;
}

export function TransactionItem({ item, isFirst, isLast, onPress }: TransactionItemProps) {
  const isExpense = item.type === 'expense';
  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={[
          styles.container,
          isFirst && styles.firstItem,
          isLast && styles.lastItem,
        ]}
        onPress={() => onPress(item)}
        activeOpacity={0.6}>
        <CategoryIcon
          icon={item.category?.icon || 'ellipsis-h'}
          size={20}
          backgroundColor={isExpense ? '#FFF0F0' : '#EEFBF3'}
          color={isExpense ? colors.expense : colors.income}
        />
        <View style={styles.info}>
          <Text style={styles.name}>{item.category?.name || '未分类'}</Text>
          {item.note ? (
            <Text style={styles.note} numberOfLines={1}>
              {item.note}
            </Text>
          ) : null}
        </View>
        <Text
          style={[
            styles.amount,
            { color: isExpense ? colors.expense : colors.income },
          ]}>
          {isExpense ? '-' : '+'}
          {formatAmount(item.amount)}
        </Text>
      </TouchableOpacity>
      {!isLast && <View style={styles.separator} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.md,
    backgroundColor: colors.white,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
  },
  firstItem: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  lastItem: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
  },
  note: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },
  amount: {
    fontSize: 17,
    fontWeight: '600',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
    marginLeft: 56,
  },
});
