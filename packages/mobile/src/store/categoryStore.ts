import { create } from 'zustand';
import { Category } from '../types/category';
import { categoryService } from '../services/category.service';

interface CategoryState {
  expenseCategories: Category[];
  incomeCategories: Category[];
  isLoading: boolean;

  fetchCategories: () => Promise<void>;
  createCategory: (data: {
    name: string;
    icon: string;
    type: 'income' | 'expense';
  }) => Promise<void>;
  deleteCategory: (id: number) => Promise<void>;
}

export const useCategoryStore = create<CategoryState>((set) => ({
  expenseCategories: [],
  incomeCategories: [],
  isLoading: false,

  fetchCategories: async () => {
    set({ isLoading: true });
    try {
      const [expense, income] = await Promise.all([
        categoryService.getAll('expense'),
        categoryService.getAll('income'),
      ]);
      set({ expenseCategories: expense, incomeCategories: income });
    } finally {
      set({ isLoading: false });
    }
  },

  createCategory: async (data) => {
    await categoryService.create(data);
    const store = useCategoryStore.getState();
    await store.fetchCategories();
  },

  deleteCategory: async (id) => {
    await categoryService.remove(id);
    const store = useCategoryStore.getState();
    await store.fetchCategories();
  },
}));
