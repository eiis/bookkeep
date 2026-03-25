import {
  Controller,
  Get,
  Delete,
  Patch,
  Param,
  Query,
  Body,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AdminGuard } from '../../common/guards/admin.guard';
import { QueryUsersDto } from './dto/query-users.dto';
import { QueryAdminTransactionsDto } from './dto/query-admin-transactions.dto';
import { UpdateCategoryDto } from '../category/dto/update-category.dto';

@UseGuards(JwtAuthGuard, AdminGuard)
@Controller('api/v1/admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  getDashboard() {
    return this.adminService.getDashboard();
  }

  @Get('users')
  getUsers(@Query() query: QueryUsersDto) {
    return this.adminService.getUsers(query);
  }

  @Get('users/:id')
  getUserDetail(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.getUserDetail(id);
  }

  @Get('transactions')
  getTransactions(@Query() query: QueryAdminTransactionsDto) {
    return this.adminService.getTransactions(query);
  }

  @Get('categories')
  getCategories() {
    return this.adminService.getCategories();
  }

  @Delete('transactions/:id')
  deleteTransaction(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.deleteTransaction(id);
  }

  @Patch('categories/:id')
  updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCategoryDto,
  ) {
    return this.adminService.updateCategory(id, dto);
  }

  @Delete('categories/:id')
  deleteCategory(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.deleteCategory(id);
  }
}
