/**
 * 日期时间工具集
 * 提供日期格式化、时间范围计算、相对时间等工具
 */

import dayjs from 'dayjs';

/**
 * 生成月份序列
 * @param startMonth 起始月份 (YYYY-MM格式)
 * @param count 月份数量
 * @param way 方向，'add'为往后，'subtract'为往前，默认'add'
 * @returns 月份序列数组
 */
export const getMonths = (
  startMonth: string, 
  count: number, 
  way: 'add' | 'subtract' = 'add'
): string[] => {
  // 解析起始月份为dayjs对象
  const startDate = dayjs(startMonth, 'YYYY-MM');
  // 创建一个数组来存储生成的日期序列
  const dateSequence = [startDate.format('YYYY-MM')];
  // 循环生成累计数量个月份
  for (let i = 1; i < count; i++) {
    const nextMonth = startDate[way](i, 'month').format('YYYY-MM');
    dateSequence.push(nextMonth);
  }
  // 返回生成的日期序列
  return dateSequence;
};

/**
 * 格式化日期
 * @param date 日期
 * @param format 格式，默认'YYYY-MM-DD'
 * @returns 格式化后的日期字符串
 */
export const formatDate = (date: dayjs.ConfigType, format: string = 'YYYY-MM-DD'): string => {
  return dayjs(date).format(format);
};

/**
 * 格式化日期时间
 * @param date 日期时间
 * @param format 格式，默认'YYYY-MM-DD HH:mm:ss'
 * @returns 格式化后的日期时间字符串
 */
export const formatDateTime = (date: dayjs.ConfigType, format: string = 'YYYY-MM-DD HH:mm:ss'): string => {
  return dayjs(date).format(format);
};

/**
 * 获取相对时间
 * @param date 日期
 * @param baseDate 基准日期，默认为当前时间
 * @returns 相对时间描述
 */
export const getRelativeTime = (date: dayjs.ConfigType, baseDate?: dayjs.ConfigType): string => {
  const target = dayjs(date);
  const base = baseDate ? dayjs(baseDate) : dayjs();
  
  const diffInMinutes = base.diff(target, 'minute');
  const diffInHours = base.diff(target, 'hour');
  const diffInDays = base.diff(target, 'day');
  
  if (diffInMinutes < 1) {
    return '刚刚';
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes}分钟前`;
  } else if (diffInHours < 24) {
    return `${diffInHours}小时前`;
  } else if (diffInDays < 7) {
    return `${diffInDays}天前`;
  } else {
    return target.format('YYYY-MM-DD');
  }
};

/**
 * 判断是否为今天
 * @param date 日期
 * @returns 是否为今天
 */
export const isToday = (date: dayjs.ConfigType): boolean => {
  return dayjs(date).isSame(dayjs(), 'day');
};

/**
 * 判断是否为昨天
 * @param date 日期
 * @returns 是否为昨天
 */
export const isYesterday = (date: dayjs.ConfigType): boolean => {
  return dayjs(date).isSame(dayjs().subtract(1, 'day'), 'day');
};

/**
 * 判断是否为明天
 * @param date 日期
 * @returns 是否为明天
 */
export const isTomorrow = (date: dayjs.ConfigType): boolean => {
  return dayjs(date).isSame(dayjs().add(1, 'day'), 'day');
};

/**
 * 获取日期范围
 * @param startDate 开始日期
 * @param endDate 结束日期
 * @param unit 单位，默认'day'
 * @returns 日期范围数组
 */
export const getDateRange = (
  startDate: dayjs.ConfigType, 
  endDate: dayjs.ConfigType, 
  unit: dayjs.ManipulateType = 'day'
): string[] => {
  const start = dayjs(startDate);
  const end = dayjs(endDate);
  const dates: string[] = [];
  
  let current = start;
  while (current.isBefore(end) || current.isSame(end)) {
    dates.push(current.format('YYYY-MM-DD'));
    current = current.add(1, unit);
  }
  
  return dates;
};

/**
 * 获取月份的开始和结束日期
 * @param date 日期
 * @returns 月份的开始和结束日期
 */
export const getMonthRange = (date: dayjs.ConfigType): { start: string; end: string } => {
  const target = dayjs(date);
  return {
    start: target.startOf('month').format('YYYY-MM-DD'),
    end: target.endOf('month').format('YYYY-MM-DD')
  };
};

/**
 * 获取年份的开始和结束日期
 * @param date 日期
 * @returns 年份的开始和结束日期
 */
export const getYearRange = (date: dayjs.ConfigType): { start: string; end: string } => {
  const target = dayjs(date);
  return {
    start: target.startOf('year').format('YYYY-MM-DD'),
    end: target.endOf('year').format('YYYY-MM-DD')
  };
};

/**
 * 计算年龄
 * @param birthDate 出生日期
 * @param baseDate 基准日期，默认为当前日期
 * @returns 年龄
 */
export const calculateAge = (birthDate: dayjs.ConfigType, baseDate?: dayjs.ConfigType): number => {
  const birth = dayjs(birthDate);
  const base = baseDate ? dayjs(baseDate) : dayjs();
  return base.diff(birth, 'year');
};

/**
 * 判断是否为工作日
 * @param date 日期
 * @returns 是否为工作日
 */
export const isWorkday = (date: dayjs.ConfigType): boolean => {
  const day = dayjs(date).day();
  return day >= 1 && day <= 5; // 周一到周五
};

/**
 * 判断是否为周末
 * @param date 日期
 * @returns 是否为周末
 */
export const isWeekend = (date: dayjs.ConfigType): boolean => {
  const day = dayjs(date).day();
  return day === 0 || day === 6; // 周日或周六
};

/**
 * 获取本周的开始和结束日期
 * @param date 日期
 * @param weekStart 一周的开始，0为周日，1为周一，默认1
 * @returns 本周的开始和结束日期
 */
export const getWeekRange = (
  date: dayjs.ConfigType, 
  weekStart: 0 | 1 = 1
): { start: string; end: string } => {
  const target = dayjs(date);
  const startOfWeek = weekStart === 1 ? target.startOf('week').add(1, 'day') : target.startOf('week');
  const endOfWeek = weekStart === 1 ? target.endOf('week').add(1, 'day') : target.endOf('week');
  
  return {
    start: startOfWeek.format('YYYY-MM-DD'),
    end: endOfWeek.format('YYYY-MM-DD')
  };
};

/**
 * 获取季度范围
 * @param date 日期
 * @returns 季度的开始和结束日期
 */
export const getQuarterRange = (date: dayjs.ConfigType): { start: string; end: string } => {
  const target = dayjs(date);
  const quarterStartMonth = Math.floor((target.month()) / 3) * 3;
  const quarterStart = target.month(quarterStartMonth).startOf('month');
  const quarterEnd = target.month(quarterStartMonth + 2).endOf('month');
  
  return {
    start: quarterStart.format('YYYY-MM-DD'),
    end: quarterEnd.format('YYYY-MM-DD')
  };
};

/**
 * 时间戳转换
 * @param timestamp 时间戳（秒或毫秒）
 * @param unit 时间戳单位，'second'或'millisecond'，默认'millisecond'
 * @returns dayjs对象
 */
export const fromTimestamp = (timestamp: number, unit: 'second' | 'millisecond' = 'millisecond'): dayjs.Dayjs => {
  return unit === 'second' ? dayjs.unix(timestamp) : dayjs(timestamp);
};

/**
 * 转换为时间戳
 * @param date 日期
 * @param unit 时间戳单位，'second'或'millisecond'，默认'millisecond'
 * @returns 时间戳
 */
export const toTimestamp = (date: dayjs.ConfigType, unit: 'second' | 'millisecond' = 'millisecond'): number => {
  const target = dayjs(date);
  return unit === 'second' ? target.unix() : target.valueOf();
};
