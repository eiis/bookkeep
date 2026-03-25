import {
  IsString,
  IsEnum,
  IsOptional,
  IsInt,
  MaxLength,
} from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @MaxLength(50)
  name: string;

  @IsString()
  @MaxLength(50)
  icon: string;

  @IsEnum(['income', 'expense'], { message: 'type必须是income或expense' })
  type: 'income' | 'expense';

  @IsOptional()
  @IsInt()
  sortOrder?: number;
}
