import { DataSource } from 'typeorm';
import { Category } from '../../modules/category/category.entity';

const defaultCategories = [
  // 支出分类
  { name: '餐饮', icon: 'food', type: 'expense' as const, sortOrder: 1 },
  { name: '交通', icon: 'car', type: 'expense' as const, sortOrder: 2 },
  { name: '购物', icon: 'shopping', type: 'expense' as const, sortOrder: 3 },
  { name: '日用', icon: 'home', type: 'expense' as const, sortOrder: 4 },
  { name: '娱乐', icon: 'gamepad', type: 'expense' as const, sortOrder: 5 },
  { name: '医疗', icon: 'hospital', type: 'expense' as const, sortOrder: 6 },
  { name: '教育', icon: 'book', type: 'expense' as const, sortOrder: 7 },
  { name: '通讯', icon: 'phone', type: 'expense' as const, sortOrder: 8 },
  { name: '服饰', icon: 'tshirt', type: 'expense' as const, sortOrder: 9 },
  { name: '住房', icon: 'building', type: 'expense' as const, sortOrder: 10 },
  {
    name: '其他',
    icon: 'ellipsis-h',
    type: 'expense' as const,
    sortOrder: 11,
  },
  // 收入分类
  { name: '工资', icon: 'briefcase', type: 'income' as const, sortOrder: 1 },
  { name: '兼职', icon: 'clock', type: 'income' as const, sortOrder: 2 },
  {
    name: '理财',
    icon: 'chart-line',
    type: 'income' as const,
    sortOrder: 3,
  },
  { name: '红包', icon: 'gift', type: 'income' as const, sortOrder: 4 },
  {
    name: '其他',
    icon: 'ellipsis-h',
    type: 'income' as const,
    sortOrder: 5,
  },
];

export async function seedCategories(dataSource: DataSource) {
  const categoryRepository = dataSource.getRepository(Category);

  const existingCount = await categoryRepository.count({
    where: { userId: null as any },
  });

  if (existingCount > 0) {
    console.log('Default categories already exist, skipping seed.');
    return;
  }

  const categories = defaultCategories.map((cat) =>
    categoryRepository.create({
      ...cat,
      userId: null,
      isDefault: true,
    }),
  );

  await categoryRepository.save(categories);
  console.log(`Seeded ${categories.length} default categories.`);
}
