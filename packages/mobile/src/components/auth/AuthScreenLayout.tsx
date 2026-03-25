import React, { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Surface, Text } from 'react-native-paper';
import { colors, spacing } from '../../theme';

interface AuthScreenLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthScreenLayout({
  badge,
  title,
  subtitle,
  children,
  footer,
}: AuthScreenLayoutProps) {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View pointerEvents="none" style={styles.backgroundLayer}>
        <View style={[styles.orb, styles.orbPrimary]} />
        <View style={[styles.orb, styles.orbSecondary]} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.badge}>
            <Text variant="labelLarge" style={styles.badgeText}>
              {badge}
            </Text>
          </View>

          <Text variant="headlineMedium" style={styles.title}>
            {title}
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            {subtitle}
          </Text>
        </View>

        <Surface style={styles.card} elevation={2}>
          <View style={styles.form}>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </Surface>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  orb: {
    position: 'absolute',
    borderRadius: 999,
  },
  orbPrimary: {
    width: 280,
    height: 280,
    top: -90,
    right: -70,
    backgroundColor: 'rgba(31, 94, 255, 0.12)',
  },
  orbSecondary: {
    width: 220,
    height: 220,
    top: 110,
    left: -120,
    backgroundColor: 'rgba(23, 138, 75, 0.10)',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  hero: {
    marginBottom: spacing.lg,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: 999,
    backgroundColor: colors.primaryLight,
  },
  badgeText: {
    color: colors.primaryDark,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  title: {
    marginTop: spacing.md,
    color: colors.text,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  card: {
    borderRadius: 28,
    backgroundColor: colors.surface,
  },
  form: {
    padding: spacing.xl,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
});
