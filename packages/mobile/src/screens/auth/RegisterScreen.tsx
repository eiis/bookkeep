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

interface RegisterForm {
  email: string;
  nickname: string;
  password: string;
  confirmPassword: string;
}

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((state) => state.register);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>({
    defaultValues: {
      email: '',
      nickname: '',
      password: '',
      confirmPassword: '',
    },
  });

  const password = watch('password');

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true);

    try {
      await register({
        email: data.email,
        password: data.password,
        nickname: data.nickname,
      });
    } catch (error) {
      Alert.alert(
        'Registration failed',
        error instanceof Error ? error.message : 'Please try again later.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreenLayout
      badge="Create account"
      title="Create your account"
      subtitle="Set up your account and start tracking income and expenses."
      footer={
        <View style={styles.footer}>
          <Text variant="bodyMedium" style={styles.footerText}>
            Already have an account?
          </Text>
          <Button
            title="Back to sign in"
            onPress={() => navigation.goBack()}
            variant="text"
          />
        </View>
      }>
      <Text variant="bodyMedium" style={styles.intro}>
        After registration, you will be signed in automatically.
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
        name="nickname"
        rules={{
          required: 'Please enter a display name.',
          maxLength: {
            value: 50,
            message: 'Display names can be up to 50 characters.',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <Input
            label="Display name"
            placeholder="How should we address you?"
            autoComplete="nickname"
            value={value}
            onChangeText={onChange}
            error={errors.nickname?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        rules={{
          required: 'Please enter a password.',
          minLength: {
            value: 6,
            message: 'Your password must be at least 6 characters.',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <Input
            label="Password"
            placeholder="At least 6 characters"
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
            value={value}
            onChangeText={onChange}
            error={errors.password?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="confirmPassword"
        rules={{
          required: 'Please confirm your password.',
          validate: (value) =>
            value === password || 'The passwords do not match.',
        }}
        render={({ field: { onChange, value } }) => (
          <Input
            label="Confirm password"
            placeholder="Enter your password again"
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
            value={value}
            onChangeText={onChange}
            error={errors.confirmPassword?.message}
          />
        )}
      />

      <Button
        title="Create account"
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
