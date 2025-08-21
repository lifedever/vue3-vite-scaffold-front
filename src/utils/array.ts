/**
 * 数组和数据处理工具集
 * 提供数组操作、数据转换、随机选择等工具
 */

import { sumBy } from 'lodash';
import _sortBy from 'lodash/sortBy';
import { toPercentNumber } from './math';

/**
 * 从数组中随机取指定个数的元素
 * @param arr 数组集合
 * @param count 需要取的个数
 * @returns 随机元素数组
 */
export const randomElements = <T>(arr: T[], count: number): T[] => {
  // 首先复制原始数组，以免修改原数组
  const newArray = [...arr];

  // 创建一个新数组用于存放随机元素
  const resultArray: T[] = [];

  // 循环指定的次数
  for (let i = 0; i < count; i++) {
    // 如果原数组为空，则跳出循环
    if (newArray.length === 0) {
      break;
    }

    // 生成一个随机索引值
    const randomIndex = Math.floor(Math.random() * newArray.length);
    // 将随机索引对应的元素添加到结果数组中，并从原数组中移除该元素
    resultArray.push(newArray[randomIndex]);
    newArray.splice(randomIndex, 1);
  }

  return resultArray;
};

/**
 * 对象转数组格式化
 * @param param0 参数对象
 * @param param0.item 要转换的对象
 * @param param0.excludeFields 排除的字段
 * @param param0.sortFun 排序函数
 * @returns 转换后的数组
 */
export const convertObjectToArray = ({ 
  item, 
  excludeFields, 
  sortFun 
}: {
  item: Record<string, any>;
  excludeFields?: string[];
  sortFun?: string | ((item: any) => any);
}): Array<{ name: string; value: any }> => {
  const result: Array<{ name: string; value: any }> = [];
  Object.keys(item).forEach(key => {
    if (!excludeFields || excludeFields.indexOf(key) === -1) {
      result.push({
        name: key,
        value: item[key],
      });
    }
  });
  if (sortFun) {
    return _sortBy(result, sortFun);
  } else {
    return result;
  }
};

/**
 * 数组按照key格式化
 * @param param0 参数对象
 * @param param0.arr 要格式化的数组
 * @param param0.key 主键字段
 * @param param0.excludeFields 排除的字段
 * @returns 格式化后的数组
 */
export const keyArrFormat = ({ 
  arr, 
  key, 
  excludeFields 
}: {
  arr: any[];
  key: string;
  excludeFields?: string[];
}): any[] => {
  if (!Array.isArray(arr)) {
    throw new Error('arr must be an array');
  }
  const result: any[] = [];
  arr.forEach(item => {
    const obj: any = {};
    Object.keys(item).forEach((keys, index) => {
      if (!excludeFields || excludeFields.indexOf(keys) === -1) {
        obj.name = item[key];
        if (keys !== key) {
          obj['value' + index] = item[keys];
        }
      }
    });
    result.push(obj);
  });
  return result;
};

/**
 * 合并两个相同key值的数组对象
 * @param array1 第一个数组
 * @param array2 第二个数组
 * @returns 合并后的数组
 */
export const mergedArray = (array1: any[], array2: any[]): any[] => {
  const mergedArray: any[] = [];
  for (let i = 0; i < array1.length; i++) {
    const mergedItem = { ...array1[i] };
    if (array2[i]) {
      Object.keys(array2[i]).forEach((key, index) => {
        const newKey = `${key}${index + 1}`;
        mergedItem[newKey] = array2[i][key];
      });
    }
    mergedArray.push(mergedItem);
  }
  return mergedArray;
};

/**
 * 数组对象求和
 * @param arr 数组
 * @param n 求和字段
 * @returns 求和结果
 */
export const objSum = (arr: any[], n: string | ((item: any) => number)): number => {
  return sumBy(arr, n);
};

/**
 * 根据名称查找单个数据
 * @param data 数据数组
 * @param name 查找的名称
 * @param key 值字段
 * @returns 查找结果
 */
export const findData = (data: any[], name: string, key: string): any[] => {
  const list = data.find(item => item.name === name);
  if (list) {
    return list.items.map((item: any) => {
      return {
        ...item,
        value: item[key],
      };
    });
  } else {
    return data.map(item => {
      return {
        ...item,
        value: item[key],
      };
    });
  }
};

/**
 * 数组属性转换（内部使用）
 * @param data 数据数组
 * @returns 转换后的数组
 */
export const arrFormat = (data: any[]): any[] => {
  data.forEach((item: any) => {
    item.value.forEach((items: any, index: number) => {
      item['value' + (index + 1)] = items.value;
    });
  });
  return data;
};

/**
 * 根据名称查找多个数据
 * @param data 数据数组
 * @param name 查找的名称
 * @param key 键名
 * @param color 颜色数组
 * @returns 查找结果
 */
export const findMoreData = (data: any[], name: string, key: string, color: string[]): any[] => {
  const list: any[] = [];
  if (data[0]?.value.some((row: any) => row.name === name)) {
    data.forEach(item => {
      item.value.find((items: any) => {
        if (items.name === name) {
          list.push({
            name: item.name,
            value: items.items.map((itemss: any, index: number) => {
              return {
                ...itemss,
                value:
                  key === 'satisfactionrate'
                    ? toPercentNumber(itemss[key])
                    : itemss[key],
                color: color[index],
              };
            }),
          });
        }
      });
    });
  } else {
    data.forEach(item => {
      list.push({
        name: item.name,
        value: item.value.map((itemss: any, index: number) => {
          return {
            ...itemss,
            value:
              key === 'satisfactionrate'
                ? toPercentNumber(itemss[key])
                : itemss[key],
            color: color[index],
          };
        }),
      });
    });
  }
  return arrFormat(list);
};

/**
 * 生成平衡的随机数组
 * @param n 数组长度
 * @param total 总和
 * @returns 随机数组
 */
export const generateBalancedRandomArray = (n: number, total: number): number[] => {
  const res: number[] = []; //最后返回的数组
  let range = total; //生成随机金额的范围
  let preTotal = 0; //已经生成的金额的和
  for (let i = 0; i < n - 1; i++) {
    const item = Math.ceil(Math.random() * (range / 2));
    res.push(item);
    range -= item; //从范围内减去已经生成的金额
    preTotal += item; //将已经生成的金额进行累加
  }
  res.push(total - preTotal); //最后将剩下的金额添加到数组中
  return res;
};
