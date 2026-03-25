import request from './request';

export interface DashboardData {
  totalUsers: number;
  totalTransactions: number;
  todayTransactions: number;
  monthlyIncome: number;
  monthlyExpense: number;
}

export const dashboardApi = {
  getDashboard(): Promise<DashboardData> {
    return request.get('/admin/dashboard') as Promise<DashboardData>;
  },
};
