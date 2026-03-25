import request from './request';

export interface User {
  id: number;
  email: string;
  nickname: string;
  role: string;
  transactionCount: number;
  createdAt: string;
}

export interface UserTransaction {
  id: number;
  type: 'income' | 'expense';
  amount: number | string;
  date: string;
  note: string;
  category?: {
    id: number;
    name: string;
    icon: string;
  } | null;
}

export interface UserDetail extends Omit<User, 'transactionCount'> {
  avatarUrl?: string | null;
  stats: {
    totalIncome: number;
    totalExpense: number;
    transactionCount: number;
  };
  recentTransactions: UserTransaction[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages?: number;
}

export const usersApi = {
  getUsers(params: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<PaginatedResponse<User>> {
    return request.get('/admin/users', {
      params,
    }) as Promise<PaginatedResponse<User>>;
  },

  getUserDetail(id: number): Promise<UserDetail> {
    return request.get(`/admin/users/${id}`) as Promise<UserDetail>;
  },
};
