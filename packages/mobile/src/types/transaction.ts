import { Category } from './category';

export interface Transaction {
  id: number;
  userId: number;
  categoryId: number;
  type: 'income' | 'expense';
  amount: number;
  note?: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  category: Category;
}

export interface CreateTransactionRequest {
  categoryId: number;
  type: 'income' | 'expense';
  amount: number;
  note?: string;
  date: string;
}

export interface TransactionQuery {
  year?: number;
  month?: number;
  type?: 'income' | 'expense';
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
