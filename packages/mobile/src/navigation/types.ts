import { NavigatorScreenParams } from '@react-navigation/native';
import { Transaction } from '../types/transaction';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type LedgerStackParamList = {
  Home: undefined;
  AddTransaction: undefined;
  TransactionDetail: { transaction: Transaction };
  CategoryManage: undefined;
};

export type AppTabParamList = {
  Ledger: NavigatorScreenParams<LedgerStackParamList>;
  Statistics: undefined;
  Profile: undefined;
};
