/**
 * 字符串处理工具集
 * 提供各种字符串格式化、转换、生成工具
 */

/**
 * 替换换行符
 * @param str 原字符串
 * @param newStr 替换的字符串，默认为空
 * @returns 替换后的字符串
 */
export const replaceBreakLine = (str: string, newStr: string = ''): string => {
  return str.replace(/\n$/, newStr);
};

/**
 * 清理HTML标记
 * @param html HTML字符串
 * @returns 清理后的纯文本
 */
export const stripHtmlTags = (html: string): string => {
  if (!html) return '';
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

/**
 * 去除markdown标记
 * @param markdownText markdown文本
 * @returns 去除标记后的文本
 */
export const removeMarkdownMarkup = (markdownText: string): string => {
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
 * 按照个数分割字符串
 * @param str 原字符串
 * @param count 每段的字符数
 * @returns 分割后的字符串数组
 */
export const splitByCount = (str: string, count: number): string[] => {
  const result: string[] = [];
  let index = 0;
  while (index < str.length) {
    result.push(str.slice(index, index + count));
    index += count;
  }
  return result;
};

/**
 * 全局替换字符串
 * @param str 原字符串
 * @param findTexts 要查找的文本数组
 * @param replaceText 替换的文本
 * @returns 替换后的字符串
 */
export const replaceAll = (str: string, findTexts: string[], replaceText: string): string => {
  let result = str || '';
  findTexts.forEach(o => {
    const regExp = new RegExp(o, 'g');
    result = result.replace(regExp, replaceText);
  });
  return result;
};

/**
 * 转换文档标记为上标
 * @param text 原文本
 * @returns 转换后的HTML文本
 */
export const convertDocToSup = (text: string): string => {
  return text.replace(/\[doc(\d+)\]/g, function (_match, number) {
    if (number >= 0 && number <= 5) {
      const nums = ['⑴', '⑵', '⑶', '⑷', '⑸'];
      return '<sup>' + nums[number - 1] + '</sup>';
    } else {
      return '<sup>' + number + '</sup>';
    }
  });
};

/**
 * 截断URL显示
 * @param url 原URL
 * @param maxLength 最大长度，默认40
 * @param separator 分隔符，默认'......'
 * @returns 截断后的URL
 */
export const truncateUrl = (url: string, maxLength: number = 40, separator: string = '......'): string => {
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

/**
 * 生成唯一ID
 * @returns 唯一ID字符串
 */
export const generateId = (): string => {
  return new Date().getTime().toString(32);
};

/**
 * 格式化驼峰命名为可读文本
 * @param camelCase 驼峰命名字符串
 * @param separator 分隔符，默认为空格
 * @returns 格式化后的字符串
 */
export const camelCaseToText = (camelCase: string, separator: string = ' '): string => {
  return camelCase
    .replace(/([A-Z])/g, `${separator}$1`)
    .toLowerCase()
    .replace(/^./, str => str.toUpperCase())
    .trim();
};

/**
 * 格式化文本为驼峰命名
 * @param text 文本字符串
 * @param firstUpperCase 首字母是否大写，默认false
 * @returns 驼峰命名字符串
 */
export const textToCamelCase = (text: string, firstUpperCase: boolean = false): string => {
  const camelCase = text
    .replace(/[-_\s]+(.)?/g, (_, char) => (char ? char.toUpperCase() : ''))
    .replace(/^\w/, char => firstUpperCase ? char.toUpperCase() : char.toLowerCase());
  
  return camelCase;
};

/**
 * 格式化文件大小显示
 * @param fileSizeInBytes 文件大小（字节）
 * @returns 格式化后的文件大小字符串
 */
export const formatFileSize = (fileSizeInBytes: number): string => {
  const KB = 1024;
  const MB = 1024 * KB;
  const GB = 1024 * MB;
  const TB = 1024 * GB;
  
  if (typeof fileSizeInBytes !== 'number') {
    return String(fileSizeInBytes);
  }

  if (fileSizeInBytes < KB) {
    return fileSizeInBytes + ' B';
  } else if (fileSizeInBytes < MB) {
    return Math.round((fileSizeInBytes / KB) * 100) / 100 + ' KB';
  } else if (fileSizeInBytes < GB) {
    return Math.round((fileSizeInBytes / MB) * 100) / 100 + ' MB';
  } else if (fileSizeInBytes < TB) {
    return Math.round((fileSizeInBytes / GB) * 100) / 100 + ' GB';
  } else {
    return Math.round((fileSizeInBytes / TB) * 100) / 100 + ' TB';
  }
};


