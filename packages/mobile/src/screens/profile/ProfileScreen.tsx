import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../../components/common/Button';
import { useAuthStore } from '../../store/authStore';
import { colors, spacing, typography } from '../../theme';
import { API_BASE_URL } from '../../utils/constants';

export function ProfileScreen() {
  const navigation = useNavigation<any>();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const refreshProfile = useAuthStore((state) => state.refreshProfile);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const displayName = useMemo(
    () => user?.nickname || user?.email?.split('@')[0] || 'Bookkeeping User',
    [user?.email, user?.nickname],
  );

  const avatarText = useMemo(
    () => displayName.trim().slice(0, 1).toUpperCase(),
    [displayName],
  );

  const handleRefreshProfile = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refreshProfile();
    } catch (error: any) {
      Alert.alert('Refresh failed', error.message);
    } finally {
      setIsRefreshing(false);
    }
  }, [refreshProfile]);

  const handleLogout = () => {
    Alert.alert('Sign out', 'Do you want to sign out of this account?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => {
          logout().catch((error: Error) => {
            Alert.alert('Sign out failed', error.message);
          });
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={() => {
            handleRefreshProfile().catch(() => undefined);
          }}
          colors={[colors.primary]}
        />
      }>
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{avatarText}</Text>
        </View>
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{user?.email || 'No email linked'}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Account details</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Display name</Text>
          <Text style={styles.infoValue}>{displayName}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{user?.email || '-'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>API base URL</Text>
          <Text style={styles.infoValue}>{API_BASE_URL}</Text>
        </View>
        <View style={[styles.infoRow, styles.infoRowLast]}>
          <Text style={styles.infoLabel}>Platform</Text>
          <Text style={styles.infoValue}>
            {Platform.OS === 'ios' ? 'iOS' : 'Android'}
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Testing notes</Text>
        <Text style={styles.tip}>
          1. Start the backend and MySQL before opening the app.
        </Text>
        <Text style={styles.tip}>
          2. Android emulators usually use `10.0.2.2:3000`; iOS simulators use
          `localhost:3000`.
        </Text>
        <Text style={styles.tip}>
          3. For real devices, point the app to your computer&apos;s LAN IP.
        </Text>
      </View>

      <Button
        title="Manage categories"
        onPress={() => navigation.navigate('Ledger', { screen: 'CategoryManage' })}
        variant="outline"
        style={styles.actionButton}
      />
      <Button
        title="Refresh profile"
        onPress={() => {
          handleRefreshProfile().catch(() => undefined);
        }}
        variant="outline"
        style={styles.actionButton}
      />
      <Button title="Sign out" onPress={handleLogout} variant="danger" />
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
    paddingBottom: spacing.xxl,
  },
  hero: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.white,
  },
  name: {
    ...typography.h2,
    color: colors.text,
    marginTop: spacing.md,
  },
  email: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  infoRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  infoLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  infoValue: {
    flexShrink: 1,
    marginLeft: spacing.md,
    ...typography.bodySmall,
    color: colors.text,
    textAlign: 'right',
  },
  tip: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    lineHeight: 22,
  },
  actionButton: {
    marginBottom: spacing.sm,
  },
});
