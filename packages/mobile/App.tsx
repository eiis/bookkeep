import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Loading } from './src/components/common/Loading';
import { AppTabs } from './src/navigation/AppTabs';
import { AuthNavigator } from './src/navigation/AuthNavigator';
import { useAuthStore } from './src/store/authStore';
import { navigationTheme, paperTheme } from './src/theme';

function AppContent() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const loadToken = useAuthStore((state) => state.loadToken);

  useEffect(() => {
    console.log('[boot] loadToken start');
    loadToken().catch(() => undefined);
  }, [loadToken]);

  useEffect(() => {
    console.log('[boot] auth state', { isAuthenticated, isLoading });
  }, [isAuthenticated, isLoading]);

  if (isLoading) {
    console.log('[boot] rendering loading state');
    return <Loading />;
  }

  console.log('[boot] rendering navigator', { isAuthenticated });
  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuthenticated ? <AppTabs /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={paperTheme}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={paperTheme.colors.surface}
        />
        <AppContent />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
