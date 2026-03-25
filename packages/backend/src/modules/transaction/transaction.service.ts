import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from './transaction.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { QueryTransactionDto } from './dto/query-transaction.dto';

@Injectable()
export class TransactionService {
  constructor(
    @InjectRepository(Transaction)
    private transactionRepository: Repository<Transaction>,
  ) {}

  async findAll(userId: number, query: QueryTransactionDto) {
    const { year, month, type, page = 1, limit = 20 } = query;

    const qb = this.transactionRepository
      .createQueryBuilder('t')
      .leftJoinAndSelect('t.category', 'category')
      .where('t.user_id = :userId', { userId });

    if (year) {
      qb.andWhere('YEAR(t.date) = :year', { year });
    }
    if (month) {
      qb.andWhere('MONTH(t.date) = :month', { month });
    }
    if (type) {
      qb.andWhere('t.type = :type', { type });
    }

    qb.orderBy('t.date', 'DESC').addOrderBy('t.createdAt', 'DESC');

    const total = await qb.getCount();
    const items = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    return { items, total, page, limit };
  }

  async create(userId: number, createDto: CreateTransactionDto) {
    const transaction = this.transactionRepository.create({
      ...createDto,
      userId,
    });
    const saved = await this.transactionRepository.save(transaction);
    return this.transactionRepository.findOne({
      where: { id: saved.id },
      relations: ['category'],
    });
  }

  async update(userId: number, id: number, updateDto: UpdateTransactionDto) {
    const transaction = await this.transactionRepository.findOne({
      where: { id },
    });
    if (!transaction) {
      throw new NotFoundException('记录不存在');
    }
    if (transaction.userId !== userId) {
      throw new ForbiddenException('无权修改此记录');
    }
    await this.transactionRepository.update(id, updateDto);
    return this.transactionRepository.findOne({
      where: { id },
      relations: ['category'],
    });
  }

  async remove(userId: number, id: number) {
    const transaction = await this.transactionRepository.findOne({
      where: { id },
    });
    if (!transaction) {
      throw new NotFoundException('记录不存在');
    }
    if (transaction.userId !== userId) {
      throw new ForbiddenException('无权删除此记录');
    }
    await this.transactionRepository.remove(transaction);
    return { message: '删除成功' };
  }
}
