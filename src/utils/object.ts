/**
 * 对象处理工具集
 */

/**
 * 将对象转换成表单FormData
 * @param object 要转换的对象
 * @returns FormData对象
 */
export const toFormData = (object: Record<string, any>): FormData => {
  const formData = new FormData();
  
  Object.keys(object).forEach(key => {
    const value = object[key];
    // 检查值是否不为 undefined 和 null
    if (value !== undefined && value !== null) {
      // 如果是文件类型，直接添加
      if (value instanceof File || value instanceof Blob) {
        formData.append(key, value);
      } else if (Array.isArray(value)) {
        // 如果是数组，将每个元素添加到同一个key
        value.forEach((item, index) => {
          if (item !== undefined && item !== null) {
            formData.append(`${key}[${index}]`, String(item));
          }
        });
      } else {
        // 其他类型转换为字符串
        formData.append(key, String(value));
      }
    }
  });
  
  return formData;
};

/**
 * 清理对象中的空属性
 * @param obj 要清理的对象
 * @param options 清理选项
 * @param options.removeEmptyString 是否移除空字符串，默认true
 * @param options.removeZero 是否移除数字0，默认false
 * @param options.removeEmptyArray 是否移除空数组，默认true
 * @param options.removeEmptyObject 是否移除空对象，默认true
 * @returns 清理后的新对象
 */
export const clearObj = <T extends Record<string, any>>(
  obj: T,
  options: {
    removeEmptyString?: boolean;
    removeZero?: boolean;
    removeEmptyArray?: boolean;
    removeEmptyObject?: boolean;
  } = {}
): Partial<T> => {
  const {
    removeEmptyString = true,
    removeZero = false,
    removeEmptyArray = true,
    removeEmptyObject = true
  } = options;

  const target: Partial<T> = {};
  
  Object.keys(obj).forEach((key) => {
    const value = obj[key];
    
    // 基本的null和undefined检查
    if (value === null || value === undefined) {
      return;
    }
    
    // 空字符串检查
    if (removeEmptyString && value === '') {
      return;
    }
    
    // 数字0检查 - 默认不移除
    if (removeZero && value === 0) {
      return;
    }
    
    // 空数组检查
    if (removeEmptyArray && Array.isArray(value) && value.length === 0) {
      return;
    }
    
    // 空对象检查 (排除Date、File等特殊对象)
    if (removeEmptyObject && 
        typeof value === 'object' && 
        !Array.isArray(value) && 
        !(value instanceof Date) && 
        !(value instanceof File) && 
        !(value instanceof Blob) &&
        Object.keys(value).length === 0) {
      return;
    }
    
    (target as any)[key] = value;
  });
  
  return target;
};

/**
 * 深度清理对象（递归清理嵌套对象）
 * @param obj 要清理的对象
 * @param options 清理选项
 * @returns 深度清理后的新对象
 */
export const deepClearObj = <T extends Record<string, any>>(
  obj: T,
  options: Parameters<typeof clearObj>[1] = {}
): Record<string, any> => {
  const cleaned = clearObj(obj, options) as Record<string, any>;
  
  Object.keys(cleaned).forEach(key => {
    const value = cleaned[key];
    if (typeof value === 'object' && 
        value !== null && 
        !Array.isArray(value) && 
        !(value instanceof Date) && 
        !(value instanceof File) && 
        !(value instanceof Blob)) {
      cleaned[key] = deepClearObj(value, options);
    }
  });
  
  return cleaned;
};

/**
 * 检查对象是否为空
 * @param obj 要检查的对象
 * @returns 是否为空
 */
export const isEmptyObject = (obj: any): boolean => {
  if (!obj || typeof obj !== 'object') {
    return true;
  }
  
  if (Array.isArray(obj)) {
    return obj.length === 0;
  }
  
  return Object.keys(obj).length === 0;
};

/**
 * 对象属性赋值工具
 * 将 source 中的属性值赋值给 target，以 target 属性为准，不增加 target，如果 source[key] 为空，则不赋值
 * @param source 源对象
 * @param target 目标对象
 * @param excludeKeys 排除的 key
 */
export const assignProps = (
  source: Record<string, any>, 
  target: Record<string, any>, 
  excludeKeys: string[] = []
): void => {
  const keys = Object.keys(target);
  keys.forEach(key => {
    if (excludeKeys.indexOf(key) === -1) {
      if (source[key] !== null && source[key] !== undefined) {
        target[key] = source[key];
      }
    }
  });
};

/**
 * 处理查询参数
 * @param dataQuery 查询数据
 * @returns 处理后的查询对象
 */
export const getQuery = (dataQuery: Record<string, any>): Record<string, any> => {
  const query = Object.assign({}, {}, dataQuery);
  if (dataQuery.dateRange) {
    if (dataQuery.dateRange.length === 2) {
      query.startDate = dataQuery.dateRange[0];
      query.endDate = dataQuery.dateRange[1];
    }
  }
  delete query.dateRange;

  Object.keys(query).forEach(key => {
    if (query[key] === 'all') {
      delete query[key];
    }
  });

  return query;
};
