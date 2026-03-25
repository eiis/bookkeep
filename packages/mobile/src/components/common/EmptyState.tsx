import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { colors, spacing } from '../../theme';

type IconName = React.ComponentProps<typeof MaterialDesignIcons>['name'];

interface EmptyStateProps {
  icon?: IconName;
  title: string;
  subtitle?: string;
}

export function EmptyState({
  icon = 'inbox-outline',
  title,
  subtitle,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <MaterialDesignIcons
        name={icon}
        size={64}
        color={colors.textLight}
      />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  title: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
