import api from './api';
import {
  MonthlySummary,
  CategoryBreakdown,
  MonthlyTrend,
} from '../types/statistics';

export const statisticsService = {
  getMonthlySummary(year: number, month: number): Promise<MonthlySummary> {
    return api.get('/api/v1/statistics/monthly', {
      params: { year, month },
    }) as any;
  },
  getCategoryBreakdown(
    year: number,
    month: number,
    type: 'income' | 'expense' = 'expense',
  ): Promise<CategoryBreakdown[]> {
    return api.get('/api/v1/statistics/category', {
      params: { year, month, type },
    }) as any;
  },
  getYearlyTrend(year: number): Promise<MonthlyTrend[]> {
    return api.get('/api/v1/statistics/trend', {
      params: { year },
    }) as any;
  },
};
