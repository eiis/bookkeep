import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from '../transaction/transaction.entity';

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionRepository: Repository<Transaction>,
  ) {}

  async getMonthlySummary(userId: number, year: number, month: number) {
    const result = await this.transactionRepository
      .createQueryBuilder('t')
      .select('t.type', 'type')
      .addSelect('SUM(t.amount)', 'total')
      .where('t.user_id = :userId', { userId })
      .andWhere('YEAR(t.date) = :year', { year })
      .andWhere('MONTH(t.date) = :month', { month })
      .groupBy('t.type')
      .getRawMany();

    const income = result.find((r) => r.type === 'income')?.total || 0;
    const expense = result.find((r) => r.type === 'expense')?.total || 0;

    return {
      income: Number(income),
      expense: Number(expense),
      balance: Number(income) - Number(expense),
    };
  }

  async getCategoryBreakdown(
    userId: number,
    year: number,
    month: number,
    type: 'income' | 'expense' = 'expense',
  ) {
    const result = await this.transactionRepository
      .createQueryBuilder('t')
      .leftJoin('t.category', 'c')
      .select('c.id', 'categoryId')
      .addSelect('c.name', 'categoryName')
      .addSelect('c.icon', 'categoryIcon')
      .addSelect('SUM(t.amount)', 'total')
      .addSelect('COUNT(t.id)', 'count')
      .where('t.user_id = :userId', { userId })
      .andWhere('YEAR(t.date) = :year', { year })
      .andWhere('MONTH(t.date) = :month', { month })
      .andWhere('t.type = :type', { type })
      .groupBy('c.id')
      .addGroupBy('c.name')
      .addGroupBy('c.icon')
      .orderBy('total', 'DESC')
      .getRawMany();

    const grandTotal = result.reduce((sum, r) => sum + Number(r.total), 0);

    return result.map((r) => ({
      categoryId: r.categoryId,
      categoryName: r.categoryName,
      categoryIcon: r.categoryIcon,
      total: Number(r.total),
      count: Number(r.count),
      percentage:
        grandTotal > 0
          ? Math.round((Number(r.total) / grandTotal) * 10000) / 100
          : 0,
    }));
  }

  async getYearlyTrend(userId: number, year: number) {
    const result = await this.transactionRepository
      .createQueryBuilder('t')
      .select('MONTH(t.date)', 'month')
      .addSelect('t.type', 'type')
      .addSelect('SUM(t.amount)', 'total')
      .where('t.user_id = :userId', { userId })
      .andWhere('YEAR(t.date) = :year', { year })
      .groupBy('MONTH(t.date)')
      .addGroupBy('t.type')
      .orderBy('month', 'ASC')
      .getRawMany();

    const months = Array.from({ length: 12 }, (_, i) => {
      const month = i + 1;
      const income =
        result.find((r) => Number(r.month) === month && r.type === 'income')
          ?.total || 0;
      const expense =
        result.find((r) => Number(r.month) === month && r.type === 'expense')
          ?.total || 0;

      return {
        month,
        income: Number(income),
        expense: Number(expense),
      };
    });

    return months;
  }
}
