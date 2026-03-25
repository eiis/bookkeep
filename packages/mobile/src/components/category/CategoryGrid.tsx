import React from 'react';
import { Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Category } from '../../types/category';
import { CategoryIcon } from './CategoryIcon';
import { colors, spacing } from '../../theme';

interface CategoryGridProps {
  categories: Category[];
  selectedId?: number;
  onSelect: (category: Category) => void;
}

export function CategoryGrid({
  categories,
  selectedId,
  onSelect,
}: CategoryGridProps) {
  const renderItem = ({ item }: { item: Category }) => {
    const isSelected = item.id === selectedId;
    return (
      <TouchableOpacity
        style={[styles.item, isSelected && styles.itemSelected]}
        onPress={() => onSelect(item)}
        activeOpacity={0.7}>
        <CategoryIcon
          icon={item.icon}
          size={24}
          backgroundColor={isSelected ? colors.primary : colors.textLight}
        />
        <Text
          style={[styles.name, isSelected && styles.nameSelected]}
          numberOfLines={1}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={categories}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      numColumns={4}
      scrollEnabled={false}
      columnWrapperStyle={styles.row}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    justifyContent: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  item: {
    width: '23%',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  itemSelected: {
    backgroundColor: colors.primaryLight,
  },
  name: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  nameSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
});
