import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { Text } from 'react-native-paper';
import { AuthScreenLayout } from '../../components/auth/AuthScreenLayout';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { AuthStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { colors, spacing } from '../../theme';

interface LoginForm {
  email: string;
  password: string;
}

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);

    try {
      await login(data);
    } catch (error) {
      Alert.alert(
        'Login failed',
        error instanceof Error ? error.message : 'Please try again later.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreenLayout
      badge="Daily bookkeeping"
      title="Sign in to your account"
      subtitle="Pick up where you left off and keep your ledger in sync."
      footer={
        <View style={styles.footer}>
          <Text variant="bodyMedium" style={styles.footerText}>
            No account yet?
          </Text>
          <Button
            title="Create one"
            onPress={() => navigation.navigate('Register')}
            variant="text"
          />
        </View>
      }>
      <Text variant="bodyMedium" style={styles.intro}>
        Sign in to sync your transactions, categories, and profile.
      </Text>

      <Controller
        control={control}
        name="email"
        rules={{
          required: 'Please enter your email address.',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address.',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <Input
            label="Email"
            placeholder="name@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            value={value}
            onChangeText={onChange}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        rules={{
          required: 'Please enter your password.',
          minLength: {
            value: 6,
            message: 'Your password must be at least 6 characters.',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <Input
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
            autoComplete="password"
            textContentType="password"
            value={value}
            onChangeText={onChange}
            error={errors.password?.message}
          />
        )}
      />

      <Button
        title="Sign in"
        onPress={handleSubmit(onSubmit)}
        loading={loading}
        style={styles.submitButton}
      />
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  intro: {
    marginBottom: spacing.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  submitButton: {
    marginTop: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  footerText: {
    color: colors.textSecondary,
  },
});
