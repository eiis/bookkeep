import { create } from 'zustand';
import { Transaction, CreateTransactionRequest, TransactionQuery } from '../types/transaction';
import { transactionService } from '../services/transaction.service';

interface TransactionState {
  transactions: Transaction[];
  total: number;
  currentPage: number;
  isLoading: boolean;
  isRefreshing: boolean;

  fetchTransactions: (query: TransactionQuery) => Promise<void>;
  refreshTransactions: (query: TransactionQuery) => Promise<void>;
  loadMore: (query: TransactionQuery) => Promise<void>;
  createTransaction: (data: CreateTransactionRequest) => Promise<void>;
  deleteTransaction: (id: number) => Promise<void>;
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  total: 0,
  currentPage: 1,
  isLoading: false,
  isRefreshing: false,

  fetchTransactions: async (query) => {
    set({ isLoading: true });
    try {
      const result = await transactionService.getAll({ ...query, page: 1 });
      set({
        transactions: result.items,
        total: result.total,
        currentPage: 1,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  refreshTransactions: async (query) => {
    set({ isRefreshing: true });
    try {
      const result = await transactionService.getAll({ ...query, page: 1 });
      set({
        transactions: result.items,
        total: result.total,
        currentPage: 1,
      });
    } finally {
      set({ isRefreshing: false });
    }
  },

  loadMore: async (query) => {
    const { transactions, total, currentPage, isLoading } = get();
    if (isLoading || transactions.length >= total) return;

    set({ isLoading: true });
    try {
      const nextPage = currentPage + 1;
      const result = await transactionService.getAll({
        ...query,
        page: nextPage,
      });
      set({
        transactions: [...transactions, ...result.items],
        total: result.total,
        currentPage: nextPage,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  createTransaction: async (data) => {
    await transactionService.create(data);
  },

  deleteTransaction: async (id) => {
    await transactionService.remove(id);
  },
}));
