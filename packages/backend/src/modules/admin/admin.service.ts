import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../category/category.entity';
import { UpdateCategoryDto } from '../category/dto/update-category.dto';
import { Transaction } from '../transaction/transaction.entity';
import { User } from '../user/user.entity';
import { QueryAdminTransactionsDto } from './dto/query-admin-transactions.dto';
import { QueryUsersDto } from './dto/query-users.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Transaction)
    private transactionRepository: Repository<Transaction>,
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async getDashboard() {
    const totalUsers = await this.userRepository.count();
    const totalTransactions = await this.transactionRepository.count();

    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    const todayTransactions = await this.transactionRepository
      .createQueryBuilder('t')
      .where('t.date = :today', { today: todayStr })
      .getCount();

    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    const monthlyStats = await this.transactionRepository
      .createQueryBuilder('t')
      .select('t.type', 'type')
      .addSelect('SUM(t.amount)', 'total')
      .where('YEAR(t.date) = :year', { year })
      .andWhere('MONTH(t.date) = :month', { month })
      .groupBy('t.type')
      .getRawMany();

    let monthlyIncome = 0;
    let monthlyExpense = 0;

    for (const stat of monthlyStats) {
      if (stat.type === 'income') {
        monthlyIncome = parseFloat(stat.total) || 0;
      } else if (stat.type === 'expense') {
        monthlyExpense = parseFloat(stat.total) || 0;
      }
    }

    return {
      totalUsers,
      totalTransactions,
      todayTransactions,
      monthlyIncome,
      monthlyExpense,
    };
  }

  async getUsers(query: QueryUsersDto) {
    const { page = 1, limit = 20, search } = query;

    const qb = this.userRepository
      .createQueryBuilder('u')
      .select([
        'u.id',
        'u.email',
        'u.nickname',
        'u.avatarUrl',
        'u.role',
        'u.createdAt',
      ])
      .addSelect((subQuery) => {
        return subQuery
          .select('COUNT(*)')
          .from(Transaction, 'tx')
          .where('tx.userId = u.id');
      }, 'transactionCount');

    if (search) {
      qb.where('u.email LIKE :search OR u.nickname LIKE :search', {
        search: `%${search}%`,
      });
    }

    qb.orderBy('u.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [rawResults, total] = await Promise.all([
      qb.getRawAndEntities(),
      qb.getCount(),
    ]);

    const items = rawResults.entities.map((user, index) => ({
      ...user,
      transactionCount: parseInt(
        rawResults.raw[index]?.transactionCount || '0',
        10,
      ),
    }));

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getUserDetail(id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    const stats = await this.transactionRepository
      .createQueryBuilder('t')
      .select('t.type', 'type')
      .addSelect('SUM(t.amount)', 'total')
      .addSelect('COUNT(*)', 'count')
      .where('t.userId = :userId', { userId: id })
      .groupBy('t.type')
      .getRawMany();

    let totalIncome = 0;
    let totalExpense = 0;
    let transactionCount = 0;

    for (const stat of stats) {
      const count = parseInt(stat.count, 10) || 0;
      transactionCount += count;

      if (stat.type === 'income') {
        totalIncome = parseFloat(stat.total) || 0;
      } else if (stat.type === 'expense') {
        totalExpense = parseFloat(stat.total) || 0;
      }
    }

    const recentTransactions = await this.transactionRepository.find({
      where: { userId: id },
      relations: ['category'],
      order: { createdAt: 'DESC' },
      take: 10,
    });

    return {
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      avatarUrl: user.avatarUrl,
      role: user.role,
      createdAt: user.createdAt,
      stats: {
        totalIncome,
        totalExpense,
        transactionCount,
      },
      recentTransactions,
    };
  }

  async getTransactions(query: QueryAdminTransactionsDto) {
    const { page = 1, limit = 20, userId, year, month, type } = query;

    const qb = this.transactionRepository
      .createQueryBuilder('t')
      .leftJoinAndSelect('t.user', 'user')
      .leftJoinAndSelect('t.category', 'category');

    if (userId) {
      qb.andWhere('t.userId = :userId', { userId });
    }

    if (year) {
      qb.andWhere('YEAR(t.date) = :year', { year });
    }

    if (month) {
      qb.andWhere('MONTH(t.date) = :month', { month });
    }

    if (type) {
      qb.andWhere('t.type = :type', { type });
    }

    qb.orderBy('t.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [items, total] = await qb.getManyAndCount();

    const safeItems = items.map((item) => {
      if (item.user) {
        const { password, ...safeUser } = item.user;
        return { ...item, user: safeUser };
      }

      return item;
    });

    return {
      items: safeItems,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getCategories() {
    return this.categoryRepository.find({
      order: {
        type: 'ASC',
        sortOrder: 'ASC',
        id: 'ASC',
      },
    });
  }

  async deleteTransaction(id: number) {
    const transaction = await this.transactionRepository.findOne({
      where: { id },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found.');
    }

    await this.transactionRepository.remove(transaction);
    return { message: 'Transaction deleted.' };
  }

  async updateCategory(id: number, dto: UpdateCategoryDto) {
    const category = await this.categoryRepository.findOne({
      where: { id },
    });

    if (!category) {
      throw new NotFoundException('Category not found.');
    }

    Object.assign(category, dto);
    return this.categoryRepository.save(category);
  }

  async deleteCategory(id: number) {
    const category = await this.categoryRepository.findOne({
      where: { id },
    });

    if (!category) {
      throw new NotFoundException('Category not found.');
    }

    const transactionCount = await this.transactionRepository.count({
      where: { categoryId: id },
    });

    if (transactionCount > 0) {
      throw new BadRequestException(
        `This category is used by ${transactionCount} transaction(s) and cannot be deleted.`,
      );
    }

    await this.categoryRepository.remove(category);
    return { message: 'Category deleted.' };
  }
}
