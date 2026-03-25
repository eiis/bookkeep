import {
  DefaultTheme as NavigationDefaultTheme,
} from '@react-navigation/native';
import {
  MD3LightTheme,
  adaptNavigationTheme,
  type MD3Theme,
} from 'react-native-paper';
import { colors } from './colors';

const { LightTheme } = adaptNavigationTheme({
  reactNavigationLight: NavigationDefaultTheme,
});

export const paperTheme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 16,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    onPrimary: colors.white,
    primaryContainer: colors.primaryLight,
    onPrimaryContainer: colors.primaryDark,
    secondary: colors.income,
    onSecondary: colors.white,
    secondaryContainer: '#D8F5E3',
    onSecondaryContainer: '#0F5A30',
    tertiary: colors.warning,
    onTertiary: colors.white,
    tertiaryContainer: '#FFE4B8',
    onTertiaryContainer: '#7A4B00',
    error: colors.danger,
    onError: colors.white,
    errorContainer: '#FFDAD6',
    onErrorContainer: '#410002',
    background: colors.background,
    onBackground: colors.text,
    surface: colors.surface,
    onSurface: colors.text,
    surfaceVariant: '#E8EDF5',
    onSurfaceVariant: colors.textSecondary,
    outline: colors.border,
    outlineVariant: colors.divider,
    shadow: 'rgba(15, 23, 42, 0.18)',
    scrim: 'rgba(15, 23, 42, 0.4)',
    inverseSurface: '#1E293B',
    inverseOnSurface: colors.white,
    inversePrimary: '#ABC7FF',
    elevation: {
      level0: 'transparent',
      level1: '#F9FBFF',
      level2: '#F3F7FF',
      level3: '#EDF3FF',
      level4: '#E8F0FF',
      level5: '#E3EDFF',
    },
  },
};

export const navigationTheme = {
  ...LightTheme,
  fonts: NavigationDefaultTheme.fonts,
  colors: {
    ...LightTheme.colors,
    primary: paperTheme.colors.primary,
    background: paperTheme.colors.background,
    card: paperTheme.colors.surface,
    text: paperTheme.colors.onSurface,
    border: paperTheme.colors.outlineVariant,
    notification: paperTheme.colors.error,
  },
};
