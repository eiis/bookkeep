import api from './api';
import {
  Transaction,
  CreateTransactionRequest,
  TransactionQuery,
  PaginatedResponse,
} from '../types/transaction';

export const transactionService = {
  getAll(query: TransactionQuery): Promise<PaginatedResponse<Transaction>> {
    return api.get('/api/v1/transactions', { params: query }) as any;
  },
  create(data: CreateTransactionRequest): Promise<Transaction> {
    return api.post('/api/v1/transactions', data) as any;
  },
  update(
    id: number,
    data: Partial<CreateTransactionRequest>,
  ): Promise<Transaction> {
    return api.patch(`/api/v1/transactions/${id}`, data) as any;
  },
  remove(id: number): Promise<void> {
    return api.delete(`/api/v1/transactions/${id}`) as any;
  },
};
