import api from './api';
import { Category } from '../types/category';

export const categoryService = {
  getAll(type?: 'income' | 'expense'): Promise<Category[]> {
    const params = type ? { type } : {};
    return api.get('/api/v1/categories', { params }) as any;
  },
  create(data: { name: string; icon: string; type: 'income' | 'expense' }): Promise<Category> {
    return api.post('/api/v1/categories', data) as any;
  },
  update(id: number, data: { name?: string; icon?: string }): Promise<Category> {
    return api.patch(`/api/v1/categories/${id}`, data) as any;
  },
  remove(id: number): Promise<void> {
    return api.delete(`/api/v1/categories/${id}`) as any;
  },
};
