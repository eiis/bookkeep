import request from './request';

export interface TransactionItem {
  id: number;
  userId: number;
  type: 'income' | 'expense';
  amount: string;
  date: string;
  note: string;
  createdAt: string;
  user: {
    id: number;
    email: string;
    nickname: string;
  };
  category: {
    id: number;
    name: string;
    icon: string;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export const transactionsApi = {
  getTransactions(params: {
    page?: number;
    limit?: number;
    userId?: number;
    type?: string;
    year?: number;
    month?: number;
  }): Promise<PaginatedResponse<TransactionItem>> {
    return request.get('/admin/transactions', { params }) as Promise<
      PaginatedResponse<TransactionItem>
    >;
  },

  deleteTransaction(id: number): Promise<void> {
    return request.delete(`/admin/transactions/${id}`) as Promise<void>;
  },
};
