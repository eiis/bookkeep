import { create } from 'zustand';
import { MonthlySummary, CategoryBreakdown, MonthlyTrend } from '../types/statistics';
import { statisticsService } from '../services/statistics.service';

interface StatisticsState {
  monthlySummary: MonthlySummary | null;
  categoryBreakdown: CategoryBreakdown[];
  yearlyTrend: MonthlyTrend[];
  isLoading: boolean;

  fetchMonthlySummary: (year: number, month: number) => Promise<void>;
  fetchCategoryBreakdown: (
    year: number,
    month: number,
    type?: 'income' | 'expense',
  ) => Promise<void>;
  fetchYearlyTrend: (year: number) => Promise<void>;
}

export const useStatisticsStore = create<StatisticsState>((set) => ({
  monthlySummary: null,
  categoryBreakdown: [],
  yearlyTrend: [],
  isLoading: false,

  fetchMonthlySummary: async (year, month) => {
    const summary = await statisticsService.getMonthlySummary(year, month);
    set({ monthlySummary: summary });
  },

  fetchCategoryBreakdown: async (year, month, type = 'expense') => {
    set({ isLoading: true });
    try {
      const breakdown = await statisticsService.getCategoryBreakdown(
        year,
        month,
        type,
      );
      set({ categoryBreakdown: breakdown });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchYearlyTrend: async (year) => {
    const trend = await statisticsService.getYearlyTrend(year);
    set({ yearlyTrend: trend });
  },
}));
