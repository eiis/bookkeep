import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/statistics')
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get('monthly')
  getMonthlySummary(
    @CurrentUser() user: { id: number },
    @Query('year') year: string,
    @Query('month') month: string,
  ) {
    return this.statisticsService.getMonthlySummary(
      user.id,
      Number(year),
      Number(month),
    );
  }

  @Get('category')
  getCategoryBreakdown(
    @CurrentUser() user: { id: number },
    @Query('year') year: string,
    @Query('month') month: string,
    @Query('type') type: 'income' | 'expense',
  ) {
    return this.statisticsService.getCategoryBreakdown(
      user.id,
      Number(year),
      Number(month),
      type,
    );
  }

  @Get('trend')
  getYearlyTrend(
    @CurrentUser() user: { id: number },
    @Query('year') year: string,
  ) {
    return this.statisticsService.getYearlyTrend(user.id, Number(year));
  }
}
