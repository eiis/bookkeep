import React from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';
import { colors, spacing } from '../../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'outline' | 'text' | 'danger';
  style?: StyleProp<ViewStyle>;
}

export function Button({
  title,
  onPress,
  loading,
  disabled,
  variant = 'primary',
  style,
}: ButtonProps) {
  const isDanger = variant === 'danger';
  const mode =
    variant === 'outline' ? 'outlined' : variant === 'text' ? 'text' : 'contained';

  const textColor =
    variant === 'text' || variant === 'outline' ? colors.primary : colors.white;

  const buttonColor =
    variant === 'danger'
      ? colors.danger
      : variant === 'primary'
        ? colors.primary
        : undefined;

  return (
    <PaperButton
      mode={mode}
      style={[
        styles.base,
        isDanger && styles.danger,
        (disabled || loading) && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      loading={loading}
      buttonColor={buttonColor}
      textColor={textColor}
      contentStyle={styles.content}
      labelStyle={styles.title}
      uppercase={false}>
      {title}
    </PaperButton>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 16,
  },
  danger: {
    shadowColor: colors.danger,
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    minHeight: 48,
    paddingHorizontal: spacing.sm,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
});
