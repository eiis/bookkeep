import {
  IsEnum,
  IsNumber,
  IsString,
  IsOptional,
  IsDateString,
  IsInt,
  Min,
  MaxLength,
} from 'class-validator';

export class CreateTransactionDto {
  @IsInt()
  categoryId: number;

  @IsEnum(['income', 'expense'], { message: 'type必须是income或expense' })
  type: 'income' | 'expense';

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01, { message: '金额必须大于0' })
  amount: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  note?: string;

  @IsDateString({}, { message: '请输入有效的日期格式' })
  date: string;
}
