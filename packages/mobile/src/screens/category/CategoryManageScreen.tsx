import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { CategoryIcon } from '../../components/category/CategoryIcon';
import { Loading } from '../../components/common/Loading';
import { EmptyState } from '../../components/common/EmptyState';
import { useCategoryStore } from '../../store/categoryStore';
import { Category } from '../../types/category';
import { colors, spacing, typography } from '../../theme';

export function CategoryManageScreen() {
  const [activeType, setActiveType] = useState<'expense' | 'income'>('expense');

  const {
    expenseCategories,
    incomeCategories,
    isLoading,
    fetchCategories,
    deleteCategory,
  } = useCategoryStore();

  useEffect(() => {
    fetchCategories().catch((err: Error) =>
      Alert.alert('Load failed', err.message),
    );
  }, [fetchCategories]);

  const categories =
    activeType === 'expense' ? expenseCategories : incomeCategories;

  const handleDelete = useCallback(
    (item: Category) => {
      if (item.userId === null || item.isDefault) {
        Alert.alert('Not allowed', 'System categories cannot be deleted.');
        return;
      }

      Alert.alert('Delete category', `Delete "${item.name}"?`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteCategory(item.id).catch((err: Error) =>
              Alert.alert('Delete failed', err.message),
            );
          },
        },
      ]);
    },
    [deleteCategory],
  );

  const renderItem = ({ item }: { item: Category }) => {
    const isSystem = item.userId === null;

    return (
      <View style={styles.item}>
        <CategoryIcon
          icon={item.icon}
          size={20}
          backgroundColor={
            activeType === 'expense' ? colors.expense : colors.income
          }
        />
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.name}</Text>
          {isSystem ? <Text style={styles.itemTag}>System</Text> : null}
        </View>
        {!isSystem ? (
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => handleDelete(item)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
            <MaterialDesignIcons
              name="trash-can-outline"
              size={20}
              color={colors.danger}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    );
  };

  if (isLoading && categories.length === 0) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[
            styles.toggleBtn,
            activeType === 'expense' && styles.toggleBtnExpense,
          ]}
          onPress={() => setActiveType('expense')}>
          <Text
            style={[
              styles.toggleText,
              activeType === 'expense' && styles.toggleTextActive,
            ]}>
            Expense ({expenseCategories.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.toggleBtn,
            activeType === 'income' && styles.toggleBtnIncome,
          ]}
          onPress={() => setActiveType('income')}>
          <Text
            style={[
              styles.toggleText,
              activeType === 'income' && styles.toggleTextActive,
            ]}>
            Income ({incomeCategories.length})
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            title="No categories yet"
            subtitle="Default categories will appear here once loaded."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  toggleRow: {
    flexDirection: 'row',
    margin: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 4,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: 10,
  },
  toggleBtnExpense: {
    backgroundColor: colors.expense,
  },
  toggleBtnIncome: {
    backgroundColor: colors.income,
  },
  toggleText: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  toggleTextActive: {
    color: colors.white,
  },
  list: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  itemInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.md,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
  },
  itemTag: {
    ...typography.caption,
    color: colors.textLight,
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    backgroundColor: colors.background,
    borderRadius: 4,
    overflow: 'hidden',
  },
  deleteBtn: {
    padding: spacing.xs,
  },
});
