import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async findAll(userId: number, type?: 'income' | 'expense') {
    const where: any[] = [{ userId }, { userId: IsNull() }];

    if (type) {
      where[0].type = type;
      where[1].type = type;
    }

    return this.categoryRepository.find({
      where,
      order: { sortOrder: 'ASC', id: 'ASC' },
    });
  }

  async create(userId: number, createCategoryDto: CreateCategoryDto) {
    const category = this.categoryRepository.create({
      ...createCategoryDto,
      userId,
      isDefault: false,
    });
    return this.categoryRepository.save(category);
  }

  async update(
    userId: number,
    id: number,
    updateCategoryDto: UpdateCategoryDto,
  ) {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException('分类不存在');
    }
    if (category.userId === null) {
      throw new ForbiddenException('不能修改系统默认分类');
    }
    if (category.userId !== userId) {
      throw new ForbiddenException('无权修改此分类');
    }
    await this.categoryRepository.update(id, updateCategoryDto);
    return this.categoryRepository.findOne({ where: { id } });
  }

  async remove(userId: number, id: number) {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException('分类不存在');
    }
    if (category.userId === null) {
      throw new ForbiddenException('不能删除系统默认分类');
    }
    if (category.userId !== userId) {
      throw new ForbiddenException('无权删除此分类');
    }
    await this.categoryRepository.remove(category);
    return { message: '删除成功' };
  }
}
