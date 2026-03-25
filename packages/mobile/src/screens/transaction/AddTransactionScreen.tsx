import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useCategoryStore } from '../../store/categoryStore';
import { useTransactionStore } from '../../store/transactionStore';
import { CategoryGrid } from '../../components/category/CategoryGrid';
import { Button } from '../../components/common/Button';
import { Category } from '../../types/category';
import { formatDate } from '../../utils/format';
import { colors, spacing, typography } from '../../theme';

export function AddTransactionScreen({ navigation }: any) {
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const { expenseCategories, incomeCategories, fetchCategories } =
    useCategoryStore();
  const { createTransaction } = useTransactionStore();

  useEffect(() => {
    fetchCategories().catch((error: Error) => {
      Alert.alert('Failed to load categories', error.message);
    });
  }, [fetchCategories]);

  const categories =
    type === 'expense' ? expenseCategories : incomeCategories;

  useEffect(() => {
    setSelectedCategory(null);
  }, [type]);

  const handleSubmit = async () => {
    if (!selectedCategory) {
      Alert.alert('Missing category', 'Please choose a category first.');
      return;
    }

    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      Alert.alert('Invalid amount', 'Please enter a valid amount.');
      return;
    }

    setLoading(true);
    try {
      await createTransaction({
        categoryId: selectedCategory.id,
        type,
        amount: numAmount,
        note: note || undefined,
        date: formatDate(date.toISOString()),
      });
      Alert.alert('Saved', 'The transaction has been saved.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err: any) {
      Alert.alert('Save failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <View style={styles.typeToggle}>
        <TouchableOpacity
          style={[styles.typeBtn, type === 'expense' && styles.typeBtnActive]}
          onPress={() => setType('expense')}>
          <Text
            style={[
              styles.typeText,
              type === 'expense' && styles.typeTextActive,
            ]}>
            Expense
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeBtn,
            type === 'income' && styles.typeBtnActiveIncome,
          ]}
          onPress={() => setType('income')}>
          <Text
            style={[
              styles.typeText,
              type === 'income' && styles.typeTextActive,
            ]}>
            Income
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.amountContainer}>
        <Text style={styles.currencySign}>CNY</Text>
        <TextInput
          style={styles.amountInput}
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          placeholderTextColor={colors.textLight}
          keyboardType="decimal-pad"
          maxLength={12}
        />
      </View>

      <Text style={styles.sectionTitle}>Choose a category</Text>
      <CategoryGrid
        categories={categories}
        selectedId={selectedCategory?.id}
        onSelect={setSelectedCategory}
      />

      <TouchableOpacity
        style={styles.dateRow}
        onPress={() => setShowDatePicker(true)}>
        <Text style={styles.dateLabel}>Date</Text>
        <Text style={styles.dateValue}>{formatDate(date.toISOString())}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_, selectedDate) => {
            setShowDatePicker(Platform.OS === 'ios');
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

      <View style={styles.noteContainer}>
        <Text style={styles.dateLabel}>Note</Text>
        <TextInput
          style={styles.noteInput}
          value={note}
          onChangeText={setNote}
          placeholder="Add an optional note"
          placeholderTextColor={colors.textLight}
          maxLength={255}
        />
      </View>

      <Button
        title="Save transaction"
        onPress={handleSubmit}
        loading={loading}
        style={styles.submitBtn}
      />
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
  },
  typeToggle: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 4,
    marginBottom: spacing.lg,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: 6,
  },
  typeBtnActive: {
    backgroundColor: colors.expense,
  },
  typeBtnActiveIncome: {
    backgroundColor: colors.income,
  },
  typeText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  typeTextActive: {
    color: colors.white,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  currencySign: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginRight: spacing.sm,
    fontWeight: '700',
  },
  amountInput: {
    flex: 1,
    ...typography.amountLarge,
    color: colors.text,
    paddingVertical: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  dateLabel: {
    ...typography.body,
    color: colors.text,
  },
  dateValue: {
    ...typography.body,
    color: colors.textSecondary,
  },
  noteContainer: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  noteInput: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: 15,
    padding: 0,
  },
  submitBtn: {
    marginTop: spacing.xl,
  },
});
