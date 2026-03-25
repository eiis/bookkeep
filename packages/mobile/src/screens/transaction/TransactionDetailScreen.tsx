import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { CategoryIcon } from '../../components/category/CategoryIcon';
import { Button } from '../../components/common/Button';
import { useTransactionStore } from '../../store/transactionStore';
import { formatAmount, formatDate, getWeekDay } from '../../utils/format';
import { colors, spacing, typography } from '../../theme';

export function TransactionDetailScreen({ route, navigation }: any) {
  const { transaction } = route.params;
  const { deleteTransaction } = useTransactionStore();
  const isExpense = transaction.type === 'expense';

  const handleDelete = () => {
    Alert.alert('Delete transaction', 'Do you want to delete this record?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTransaction(transaction.id);
            navigation.goBack();
          } catch (err: any) {
            Alert.alert('Delete failed', err.message);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <CategoryIcon
            icon={transaction.category?.icon || 'ellipsis-h'}
            size={28}
            backgroundColor={isExpense ? colors.expense : colors.income}
          />
          <Text style={styles.categoryName}>
            {transaction.category?.name || 'Uncategorized'}
          </Text>
        </View>

        <Text
          style={[
            styles.amount,
            { color: isExpense ? colors.expense : colors.income },
          ]}>
          {isExpense ? '-' : '+'}
          {formatAmount(transaction.amount)}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Type</Text>
          <Text style={styles.value}>
            {isExpense ? 'Expense' : 'Income'}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Date</Text>
          <Text style={styles.value}>
            {formatDate(transaction.date)} {getWeekDay(transaction.date)}
          </Text>
        </View>

        {transaction.note ? (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Note</Text>
            <Text style={styles.value}>{transaction.note}</Text>
          </View>
        ) : null}
      </View>

      <Button
        title="Delete transaction"
        onPress={handleDelete}
        variant="danger"
        style={styles.deleteBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  categoryName: {
    ...typography.h3,
    marginLeft: spacing.md,
    color: colors.text,
  },
  amount: {
    ...typography.amountLarge,
    textAlign: 'center',
    marginVertical: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
  },
  label: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  value: {
    fontSize: 15,
    color: colors.text,
  },
  deleteBtn: {
    marginTop: spacing.lg,
  },
});
