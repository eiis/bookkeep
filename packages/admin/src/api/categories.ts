import request from './request';

export interface Category {
  id: number;
  name: string;
  icon: string;
  type: 'income' | 'expense';
  sortOrder: number;
  isDefault: boolean;
  userId: number | null;
}

export const categoriesApi = {
  getCategories(): Promise<Category[]> {
    return request.get('/admin/categories') as Promise<Category[]>;
  },

  updateCategory(
    id: number,
    data: { name?: string; icon?: string; sortOrder?: number }
  ): Promise<Category> {
    return request.patch(`/admin/categories/${id}`, data) as Promise<Category>;
  },

  deleteCategory(id: number): Promise<void> {
    return request.delete(`/admin/categories/${id}`) as Promise<void>;
  },
};
