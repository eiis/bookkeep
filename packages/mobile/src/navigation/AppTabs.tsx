import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { StatisticsScreen } from '../screens/statistics/StatisticsScreen';
import { colors } from '../theme';
import { LedgerStackNavigator } from './LedgerStackNavigator';
import { AppTabParamList } from './types';

type IconName = React.ComponentProps<typeof MaterialDesignIcons>['name'];

const Tab = createBottomTabNavigator<AppTabParamList>();

const TAB_ICONS: Record<keyof AppTabParamList, IconName> = {
  Ledger: 'book-open-page-variant-outline',
  Statistics: 'chart-box-outline',
  Profile: 'account-circle-outline',
};

function renderTabBarIcon(
  routeName: keyof AppTabParamList,
  color: string,
  size: number,
) {
  return (
    <MaterialDesignIcons
      name={TAB_ICONS[routeName]}
      color={color}
      size={size}
    />
  );
}

export function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 64,
          paddingTop: 8,
          paddingBottom: 8,
          borderTopColor: colors.border,
          backgroundColor: colors.white,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size }) =>
          renderTabBarIcon(route.name, color, size),
      })}>
      <Tab.Screen
        name="Ledger"
        component={LedgerStackNavigator}
        options={{ tabBarLabel: 'Ledger' }}
      />
      <Tab.Screen
        name="Statistics"
        component={StatisticsScreen}
        options={{ tabBarLabel: 'Stats' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}
