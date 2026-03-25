export interface Category {
  id: number;
  userId: number | null;
  name: string;
  icon: string;
  type: 'income' | 'expense';
  sortOrder: number;
  isDefault: boolean;
}
