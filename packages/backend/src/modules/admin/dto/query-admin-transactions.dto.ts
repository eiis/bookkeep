import { IsOptional, IsInt } from 'class-validator';
import { Type } from 'class-transformer';
import { QueryTransactionDto } from '../../transaction/dto/query-transaction.dto';

export class QueryAdminTransactionsDto extends QueryTransactionDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  userId?: number;
}
