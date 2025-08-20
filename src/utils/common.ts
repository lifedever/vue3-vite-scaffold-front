import { round, sumBy } from 'lodash';
import dayjs from 'dayjs';
import _sortBy from 'lodash/sortBy';
import Big from 'big.js';
import { api as viewerApi } from 'v-viewer';

const openNewWindow = url => {
  let a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('target', '_blank');
  a.click();
};

const formatFileSize = fileSizeInBytes => {
  const KB = 1024;
  const MB = 1024 * KB;
  const GB = 1024 * MB;
  const TB = 1024 * GB;
  if (typeof fileSizeInBytes !== 'number') {
    return fileSizeInBytes;
  }

  if (fileSizeInBytes < KB) {
    return fileSizeInBytes + ' B';
  } else if (fileSizeInBytes < MB) {
    return round(fileSizeInBytes / KB, 2) + ' KB';
  } else if (fileSizeInBytes < GB) {
    return round(fileSizeInBytes / MB, 2) + ' MB';
  } else if (fileSizeInBytes < TB) {
    return round(fileSizeInBytes / GB, 2) + ' GB';
  } else {
    return round(fileSizeInBytes / TB, 2) + ' TB';
  }
};

/**
 * 生成唯一Id
 * @returns {string}
 */
const generateId = () => {
  return new Date().getTime().toString(32);
};

/**
 * 替换换行符
 */
const replaceBreakLine = (str, newStr = '') => {
  return str.replace(/\n$/, newStr);
};

/**
 * 清理html 标记
 */
const stripHtmlTags = html => {
  if (!html) return '';
  let tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

/**
 * 去除markdown 标记
 * @param markdownText
 * @returns {*}
 */
const removeMarkdownMarkup = markdownText => {
  // 替换标题标记，保留标题文本
  let text = markdownText.replace(/^(#+)(.*?)\1/gm, '$2');
  // 替换无序列表项，保留列表文本
  text = text.replace(/^(-+)(\s*)(.*)$/gm, '$3');
  // 替换链接，保留链接文本
  text = text.replace(
    /($$)(.*?)($$)(.*?)($$)|(!)($$)(.*?)($$)(.*?)($$)|($)(.*?)($)/g,
    '$2$5$7$9'
  );
  // 替换图片，保留图片描述
  text = text.replace(/(\!)($$)(.*?)($$)(.*?)($$)/g, '$3$5');
  // 替换粗体，保留粗体文本
  text = text.replace(/(\*\*)(.*?)\1/g, '$2');
  // 替换斜体，保留斜体文本
  text = text.replace(/(\*)(.*?)\1/g, '$2');
  // 替换引用链接，保留引用文本
  text = text.replace(/(\$\$)(.*?)\1(.*?)/gm, '$2');
  // 替换代码块，保留代码文本
  text = text.replace(/(\`\`\`)(.*?)\1/gm, '$2');
  // 替换行内代码，保留代码文本
  text = text.replace(/(\`)(.*?)\1/g, '$2');
  // 替换普通链接，保留链接文本
  text = text.replace(/($)(.*?)($)/g, '$2');

  return text;
};

/**
 * 将 source 中的属性值赋值给 target，以 target 属性为准，不增加 target，如果 source[key] 为空，则不赋值
 * @param source
 * @param target
 * @param excludeKeys 排除的 key
 */
const assignProps = (source, target, excludeKeys = []) => {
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
 * 按照个数分割字符串
 * @param str
 * @param count
 */
const splitByCount = (str, count) => {
  const result = [];
  let index = 0;
  while (index < str.length) {
    result.push(str.slice(index, index + count));
    index += count;
  }
  return result;
};

const getMonths = (startMonth, count, way = 'add') => {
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

const convertObjectToArray = ({ item, excludeFields, sortFun }) => {
  const result = [];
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

const keyArrFormat = ({ arr, key, excludeFields }) => {
  if (!Array.isArray(arr)) {
    throw new Error('arr must be an array');
  }
  const result = [];
  arr.forEach(item => {
    const obj = {};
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

// 合并两个相同 key 值的数组对象
const mergedArray = (array1, array2) => {
  const mergedArray = [];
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
 * 下载 DataUrl
 * @param uri
 * @param name
 */
const downloadURI = (uri, name) => {
  const link = document.createElement('a');
  link.download = name;
  link.href = uri;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  link.remove();
};

/**
 * 生成指定范围的随机整数
 * @param min 最小值
 * @param max 最大值
 * @returns {*}
 */
const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * 从数组中随机取指定个数的元素
 * @param arr 数组集合
 * @param count 个数
 */
const randomElements = (arr, count) => {
  // 首先复制原始数组，以免修改原数组
  const newArray = [...arr];

  // 创建一个新数组用于存放随机元素
  const resultArray = [];

  // 循环指定的次数
  for (var i = 0; i < count; i++) {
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

//判断是否已经引入js
const isInclude = name => {
  var js = /js$/i.test(name);
  var es = document.getElementsByTagName(js ? 'script' : 'link');
  for (var i = 0; i < es.length; i++)
    if (es[i][js ? 'src' : 'href'].indexOf(name) != -1) return true;
  return false;
};
/**
 * 转换为百分比的数值
 * @param value
 * @param scale 保留的小数位
 * @returns {*}
 */
const toPercentNumber = (value, scale = 1) => {
  if (!value && value !== 0) {
    return null;
  }
  return Big(value).mul(100).toFixed(scale);
};

/**
 * 格式化为百分比
 * @param value
 * @param allowNull 允许为空
 * @param emptyChar 如果为空，显示的字符
 * @returns {string|*}
 */
const percentage = (value, allowNull = false, emptyChar = '') => {
  if (!value && value !== 0) {
    if (allowNull) {
      return emptyChar;
    } else {
      return '-';
    }
  }
  return toPercentNumber(value) + '%';
};

const numberNullFormat = value => {
  if (!value && value !== 0) {
    return '-';
  }
  return value;
};
/** 根据名称查找单个数据 */
const findData = (data, name, key) => {
  const list = data.find(item => item.name === name);
  if (list) {
    return list.items.map(item => {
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
/** 数组属性转换 */
const arrFormat = data => {
  data.forEach(item => {
    item.value.forEach((items, index) => {
      item['value' + (index + 1)] = items.value;
    });
  });
  return data;
};
/** 根据名称查找多个数据 */
const findMoreData = (data, name, key, color) => {
  const list = [];
  if (data[0]?.value.some(row => row.name === name)) {
    data.forEach(item => {
      item.value.find(items => {
        if (items.name === name) {
          list.push({
            name: item.name,
            value: items.items.map((itemss, index) => {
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
        value: item.value.map((itemss, index) => {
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
  return arrFormat(list, key);
};
/** 数组对象求和 */
const objSum = (arr, n) => {
  return sumBy(arr, n);
};

const replaceAll = (str, findTexts, replaceText) => {
  let result = str || '';
  findTexts.forEach(o => {
    const regExp = new RegExp(o, 'g');
    result = result.replace(regExp, replaceText);
  });
  return result;
};
/**
 * 预览图片
 * @param imageUrls
 */
const viewImages = imageUrls => {
  const option = {
    images: imageUrls.map(o => {
      return { src: o, 'data-source': o };
    }),
    options: {
      toolbar: false,
      title: false,
      navbar: false,
    },
  };
  viewerApi(option);
};

const convertDocToSup = text => {
  return text.replace(/\[doc(\d+)\]/g, function (match, number) {
    if (number >= 0 && number <= 5) {
      const nums = ['⑴', '⑵', '⑶', '⑷', '⑸'];
      return '<sup>' + nums[number - 1] + '</sup>';
    } else {
      return '<sup>' + number + '</sup>';
    }
  });
};

const generateBalancedRandomArray = (n, total) => {
  var res = []; //最后返回的数组
  var range = total; //生成随机金额的范围
  var preTotal = 0; //已经生成的金额的和
  for (var i = 0; i < n - 1; i++) {
    var item = Math.ceil(Math.random() * (range / 2));
    res.push(item);
    range -= item; //从范围内减去已经生成的金额
    preTotal += item; //将已经生成的金额进行累加
  }
  res.push(total - preTotal); //最后将剩下的金额添加到数组中
  return res;
};

const scrollBottom = (dom, behavior) => {
  dom.scrollTo({
    top: dom.scrollHeight,
    behavior: behavior || 'auto',
  });
};

const getAppName = () => {
  return import.meta.env.VITE_APP_NAME;
};

const getQuery = dataQuery => {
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

const truncateUrl = (url, maxLength = 40, separator = '......') => {
  // 如果URL本身就不长，直接返回
  if (url.length <= maxLength) return url;

  // 计算每边应该保留的字符数
  const sideLength = Math.floor((maxLength - separator.length) / 2);

  // 获取开头和结尾部分
  const start = url.substring(0, sideLength);
  const end = url.substring(url.length - sideLength);

  // 组合并返回
  return start + separator + end;
};

export {
  openNewWindow,
  formatFileSize,
  generateId,
  replaceBreakLine,
  stripHtmlTags,
  assignProps,
  splitByCount,
  getMonths,
  convertObjectToArray,
  keyArrFormat,
  mergedArray,
  downloadURI,
  isInclude,
  randomElements,
  randomInt,
  toPercentNumber,
  percentage,
  numberNullFormat,
  findData,
  findMoreData,
  objSum,
  replaceAll,
  viewImages,
  convertDocToSup,
  removeMarkdownMarkup,
  generateBalancedRandomArray,
  scrollBottom,
  getAppName,
  getQuery,
  truncateUrl,
};
