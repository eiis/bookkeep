import React from 'react';
import { View, StyleSheet } from 'react-native';
import { HelperText, TextInput as PaperTextInput } from 'react-native-paper';
import { colors, spacing } from '../../theme';

interface InputProps
  extends Omit<React.ComponentProps<typeof PaperTextInput>, 'error' | 'mode'> {
  label?: string;
  error?: string;
}

export function Input({ label, error, style, ...props }: InputProps) {
  return (
    <View style={styles.container}>
      <PaperTextInput
        mode="outlined"
        label={label}
        error={Boolean(error)}
        style={[styles.input, style]}
        outlineStyle={[styles.outline, error && styles.inputError]}
        contentStyle={styles.content}
        textColor={colors.text}
        theme={{
          colors: {
            primary: colors.primary,
            outline: colors.border,
            onSurfaceVariant: colors.textSecondary,
            error: colors.danger,
          },
        }}
        {...props}
      />
      <HelperText
        type="error"
        visible={Boolean(error)}
        padding="none"
        style={styles.error}>
        {error ?? ''}
      </HelperText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.white,
  },
  outline: {
    borderRadius: 16,
  },
  content: {
    minHeight: 48,
  },
  inputError: {
    borderColor: colors.danger,
  },
  error: {
    fontSize: 12,
    marginTop: spacing.xs / 2,
  },
});
