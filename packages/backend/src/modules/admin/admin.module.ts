import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { User } from '../user/user.entity';
import { Transaction } from '../transaction/transaction.entity';
import { Category } from '../category/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Transaction, Category])],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
