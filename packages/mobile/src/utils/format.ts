import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';

dayjs.locale('zh-cn');

export function formatAmount(amount: number): string {
  return `CNY ${Number(amount ?? 0).toFixed(2)}`;
}

export function formatDate(date: string, format = 'YYYY-MM-DD'): string {
  return dayjs(date).format(format);
}

export function formatDateChinese(date: string): string {
  return dayjs(date).format('MM-DD');
}

export function formatMonthChinese(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, '0')}`;
}

export function getWeekDay(date: string): string {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[dayjs(date).day()];
}

export function isToday(date: string): boolean {
  return dayjs(date).isSame(dayjs(), 'day');
}
