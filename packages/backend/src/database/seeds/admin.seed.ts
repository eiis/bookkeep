import { DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../../modules/user/user.entity';

export async function seedAdmin(dataSource: DataSource) {
  const userRepository = dataSource.getRepository(User);

  const existing = await userRepository.findOne({
    where: { email: 'admin@admin.com' },
  });

  if (existing) {
    console.log('Admin user already exists, skipping seed.');
    return;
  }

  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = userRepository.create({
    email: 'admin@admin.com',
    password: hashedPassword,
    nickname: 'Admin',
    role: 'admin',
  });

  await userRepository.save(admin);
  console.log('Seeded admin user: admin@admin.com / admin123');
}
