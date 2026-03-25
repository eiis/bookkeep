import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AddTransactionScreen } from '../screens/transaction/AddTransactionScreen';
import { CategoryManageScreen } from '../screens/category/CategoryManageScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import { TransactionDetailScreen } from '../screens/transaction/TransactionDetailScreen';
import { colors } from '../theme';
import { LedgerStackParamList } from './types';

const Stack = createNativeStackNavigator<LedgerStackParamList>();

export function LedgerStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: colors.text,
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.white },
        headerTitleStyle: { fontSize: 17, fontWeight: '600' },
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AddTransaction"
        component={AddTransactionScreen}
        options={{ title: 'Add entry' }}
      />
      <Stack.Screen
        name="TransactionDetail"
        component={TransactionDetailScreen}
        options={{ title: 'Transaction details' }}
      />
      <Stack.Screen
        name="CategoryManage"
        component={CategoryManageScreen}
        options={{ title: 'Manage categories' }}
      />
    </Stack.Navigator>
  );
}
