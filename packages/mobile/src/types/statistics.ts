export interface MonthlySummary {
  income: number;
  expense: number;
  balance: number;
}

export interface CategoryBreakdown {
  categoryId: number;
  categoryName: string;
  categoryIcon: string;
  total: number;
  count: number;
  percentage: number;
}

export interface MonthlyTrend {
  month: number;
  income: number;
  expense: number;
}
