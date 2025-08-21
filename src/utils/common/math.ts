/**
 * 数学计算工具集
 * 提供安全的数学运算、百分比计算、数字格式化等工具
 */

// 如果需要高精度计算，可以安装 big.js 库
// import Big from 'big.js';

/**
 * 生成指定范围的随机整数
 * @param min 最小值
 * @param max 最大值
 * @returns 随机整数
 */
export const randomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * 转换为百分比的数值
 * @param value 原值
 * @param scale 保留的小数位，默认1
 * @returns 百分比数值字符串
 */
export const toPercentNumber = (value: any, scale: number = 1): string | null => {
  if (!value && value !== 0) {
    return null;
  }
  return (Number(value) * 100).toFixed(scale);
};

/**
 * 格式化为百分比
 * @param value 原值
 * @param allowNull 允许为空，默认false
 * @param emptyChar 如果为空，显示的字符，默认'-'
 * @returns 百分比字符串
 */
export const percentage = (value: any, allowNull: boolean = false, emptyChar: string = ''): string => {
  if (!value && value !== 0) {
    if (allowNull) {
      return emptyChar;
    } else {
      return '-';
    }
  }
  return toPercentNumber(value) + '%';
};

/**
 * 数字空值格式化
 * @param value 值
 * @returns 格式化后的值
 */
export const numberNullFormat = (value: any): any => {
  if (!value && value !== 0) {
    return '-';
  }
  return value;
};

/**
 * 安全的加法运算（防止浮点数精度问题）
 * @param a 加数
 * @param b 被加数
 * @returns 和
 */
export const safeAdd = (a: number | string, b: number | string): number => {
  const numA = Number(a);
  const numB = Number(b);
  const factor = Math.pow(10, Math.max(getDecimalPlaces(numA), getDecimalPlaces(numB)));
  return (Math.round(numA * factor) + Math.round(numB * factor)) / factor;
};

/**
 * 安全的减法运算
 * @param a 被减数
 * @param b 减数
 * @returns 差
 */
export const safeSubtract = (a: number | string, b: number | string): number => {
  const numA = Number(a);
  const numB = Number(b);
  const factor = Math.pow(10, Math.max(getDecimalPlaces(numA), getDecimalPlaces(numB)));
  return (Math.round(numA * factor) - Math.round(numB * factor)) / factor;
};

/**
 * 安全的乘法运算
 * @param a 乘数
 * @param b 被乘数
 * @returns 积
 */
export const safeMultiply = (a: number | string, b: number | string): number => {
  const numA = Number(a);
  const numB = Number(b);
  const factor = Math.pow(10, getDecimalPlaces(numA) + getDecimalPlaces(numB));
  return (Math.round(numA * Math.pow(10, getDecimalPlaces(numA))) * Math.round(numB * Math.pow(10, getDecimalPlaces(numB)))) / factor;
};

/**
 * 安全的除法运算
 * @param a 被除数
 * @param b 除数
 * @returns 商
 */
export const safeDivide = (a: number | string, b: number | string): number => {
  const numA = Number(a);
  const numB = Number(b);
  if (numB === 0) {
    throw new Error('Division by zero');
  }
  const factor = Math.pow(10, Math.max(getDecimalPlaces(numA), getDecimalPlaces(numB)));
  return (Math.round(numA * factor) / Math.round(numB * factor));
};

/**
 * 获取数字的小数位数
 */
function getDecimalPlaces(num: number): number {
  const str = num.toString();
  if (str.indexOf('.') !== -1 && str.indexOf('e-') === -1) {
    return str.split('.')[1].length;
  } else if (str.indexOf('e-') !== -1) {
    const parts = str.split('e-');
    return parseInt(parts[1], 10);
  }
  return 0;
}

/**
 * 四舍五入到指定小数位
 * @param value 值
 * @param decimals 小数位数，默认2
 * @returns 四舍五入后的数字
 */
export const roundTo = (value: number | string, decimals: number = 2): number => {
  const num = Number(value);
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
};

/**
 * 保留指定小数位（不四舍五入）
 * @param value 值
 * @param decimals 小数位数，默认2
 * @returns 格式化后的字符串
 */
export const toFixed = (value: number | string, decimals: number = 2): string => {
  return Number(value).toFixed(decimals);
};

/**
 * 数字格式化（添加千分位分隔符）
 * @param value 数字
 * @param decimals 小数位数，默认2
 * @param separator 千分位分隔符，默认','
 * @returns 格式化后的字符串
 */
export const formatNumber = (
  value: number | string, 
  decimals: number = 2, 
  separator: string = ','
): string => {
  const fixed = Number(value).toFixed(decimals);
  const parts = fixed.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return parts.join('.');
};

/**
 * 计算两个数的比例
 * @param numerator 分子
 * @param denominator 分母
 * @param scale 小数位数，默认2
 * @returns 比例（0-1之间的小数）
 */
export const calculateRatio = (
  numerator: number | string, 
  denominator: number | string, 
  scale: number = 2
): number => {
  const denom = Number(denominator);
  if (denom === 0) {
    return 0;
  }
  return Number((Number(numerator) / denom).toFixed(scale));
};

/**
 * 计算百分比
 * @param numerator 分子
 * @param denominator 分母
 * @param scale 小数位数，默认1
 * @returns 百分比数值
 */
export const calculatePercentage = (
  numerator: number | string, 
  denominator: number | string, 
  scale: number = 1
): number => {
  const ratio = calculateRatio(numerator, denominator, scale + 2);
  return Number((ratio * 100).toFixed(scale));
};

/**
 * 计算平均值
 * @param numbers 数字数组
 * @param scale 小数位数，默认2
 * @returns 平均值
 */
export const calculateAverage = (numbers: (number | string)[], scale: number = 2): number => {
  if (numbers.length === 0) {
    return 0;
  }
  
  const sum = numbers.reduce((acc, num) => Number(acc) + Number(num), 0);
  return Number((Number(sum) / numbers.length).toFixed(scale));
};

/**
 * 数字范围限制
 * @param value 值
 * @param min 最小值
 * @param max 最大值
 * @returns 限制后的值
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * 检查是否为有效数字
 * @param value 值
 * @returns 是否为有效数字
 */
export const isValidNumber = (value: any): boolean => {
  return !isNaN(Number(value)) && isFinite(Number(value));
};
