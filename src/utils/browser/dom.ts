/**
 * DOM 操作工具集
 * 提供浏览器DOM操作、文件下载、滚动控制等工具
 */

import { api as viewerApi } from 'v-viewer';

/**
 * 在新窗口中打开URL
 * @param url 要打开的URL
 */
export const openNewWindow = (url: string): void => {
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('target', '_blank');
  a.click();
};

/**
 * 下载DataUrl
 * @param uri 数据URI
 * @param name 文件名
 */
export const downloadURI = (uri: string, name: string): void => {
  const link = document.createElement('a');
  link.download = name;
  link.href = uri;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  link.remove();
};

/**
 * 下载文本内容为文件
 * @param content 文本内容
 * @param filename 文件名
 * @param mimeType MIME类型，默认'text/plain'
 */
export const downloadText = (content: string, filename: string, mimeType: string = 'text/plain'): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  downloadURI(url, filename);
  URL.revokeObjectURL(url);
};

/**
 * 下载JSON数据为文件
 * @param data JSON数据
 * @param filename 文件名
 */
export const downloadJSON = (data: any, filename: string): void => {
  const jsonStr = JSON.stringify(data, null, 2);
  downloadText(jsonStr, filename, 'application/json');
};

/**
 * 滚动到底部
 * @param dom DOM元素
 * @param behavior 滚动行为，默认'auto'
 */
export const scrollBottom = (dom: Element, behavior: ScrollBehavior = 'auto'): void => {
  dom.scrollTo({
    top: dom.scrollHeight,
    behavior,
  });
};

/**
 * 滚动到顶部
 * @param dom DOM元素
 * @param behavior 滚动行为，默认'auto'
 */
export const scrollTop = (dom: Element, behavior: ScrollBehavior = 'auto'): void => {
  dom.scrollTo({
    top: 0,
    behavior,
  });
};

/**
 * 滚动到指定位置
 * @param dom DOM元素
 * @param top 顶部位置
 * @param left 左侧位置，默认0
 * @param behavior 滚动行为，默认'auto'
 */
export const scrollTo = (
  dom: Element, 
  top: number, 
  left: number = 0, 
  behavior: ScrollBehavior = 'auto'
): void => {
  dom.scrollTo({
    top,
    left,
    behavior,
  });
};

/**
 * 平滑滚动到元素
 * @param element 目标元素或选择器
 * @param offset 偏移量，默认0
 */
export const smoothScrollToElement = (element: string | Element, offset: number = 0): void => {
  const target = typeof element === 'string' ? document.querySelector(element) : element;
  if (target) {
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset + offset;
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
};

/**
 * 判断是否已经引入JS或CSS文件
 * @param name 文件名或路径
 * @returns 是否已引入
 */
export const isInclude = (name: string): boolean => {
  const js = /js$/i.test(name);
  const elements = document.getElementsByTagName(js ? 'script' : 'link');
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i] as HTMLScriptElement | HTMLLinkElement;
    const src = js ? (element as HTMLScriptElement).src : (element as HTMLLinkElement).href;
    if (src.indexOf(name) !== -1) return true;
  }
  return false;
};

/**
 * 动态加载JS文件
 * @param src JS文件路径
 * @param callback 加载完成回调
 */
export const loadScript = (src: string, callback?: () => void): void => {
  if (isInclude(src)) {
    callback?.();
    return;
  }
  
  const script = document.createElement('script');
  script.src = src;
  script.onload = () => callback?.();
  document.head.appendChild(script);
};

/**
 * 动态加载CSS文件
 * @param href CSS文件路径
 * @param callback 加载完成回调
 */
export const loadCSS = (href: string, callback?: () => void): void => {
  if (isInclude(href)) {
    callback?.();
    return;
  }
  
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.onload = () => callback?.();
  document.head.appendChild(link);
};

/**
 * 预览图片
 * @param imageUrls 图片URL数组
 */
export const viewImages = (imageUrls: string[]): void => {
  const option = {
    images: imageUrls.map(url => {
      return { src: url, 'data-source': url };
    }),
    options: {
      toolbar: false,
      title: false,
      navbar: false,
    },
  };
  viewerApi(option);
};

/**
 * 复制文本到剪贴板
 * @param text 要复制的文本
 * @returns Promise，成功时resolve，失败时reject
 */
export const copyToClipboard = async (text: string): Promise<void> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      // 兼容旧浏览器
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      textArea.remove();
    }
  } catch (error) {
    throw new Error('复制失败: ' + error);
  }
};

/**
 * 获取元素的位置信息
 * @param element 元素或选择器
 * @returns 位置信息对象
 */
export const getElementPosition = (element: string | Element): DOMRect | null => {
  const target = typeof element === 'string' ? document.querySelector(element) : element;
  return target ? target.getBoundingClientRect() : null;
};

/**
 * 检查元素是否在视口中
 * @param element 元素或选择器
 * @param threshold 阈值，0-1之间，默认0
 * @returns 是否在视口中
 */
export const isElementInViewport = (element: string | Element, threshold: number = 0): boolean => {
  const target = typeof element === 'string' ? document.querySelector(element) : element;
  if (!target) return false;
  
  const rect = target.getBoundingClientRect();
  const viewHeight = window.innerHeight || document.documentElement.clientHeight;
  const viewWidth = window.innerWidth || document.documentElement.clientWidth;
  
  const verticalThreshold = viewHeight * threshold;
  const horizontalThreshold = viewWidth * threshold;
  
  return (
    rect.top >= -verticalThreshold &&
    rect.left >= -horizontalThreshold &&
    rect.bottom <= viewHeight + verticalThreshold &&
    rect.right <= viewWidth + horizontalThreshold
  );
};

/**
 * 全屏显示元素
 * @param element 要全屏的元素，默认为document.documentElement
 */
export const requestFullscreen = (element: Element = document.documentElement): void => {
  if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if ((element as any).mozRequestFullScreen) {
    (element as any).mozRequestFullScreen();
  } else if ((element as any).webkitRequestFullscreen) {
    (element as any).webkitRequestFullscreen();
  } else if ((element as any).msRequestFullscreen) {
    (element as any).msRequestFullscreen();
  }
};

/**
 * 退出全屏
 */
export const exitFullscreen = (): void => {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if ((document as any).mozCancelFullScreen) {
    (document as any).mozCancelFullScreen();
  } else if ((document as any).webkitExitFullscreen) {
    (document as any).webkitExitFullscreen();
  } else if ((document as any).msExitFullscreen) {
    (document as any).msExitFullscreen();
  }
};

/**
 * 检查是否处于全屏状态
 * @returns 是否全屏
 */
export const isFullscreen = (): boolean => {
  return !!(
    document.fullscreenElement ||
    (document as any).mozFullScreenElement ||
    (document as any).webkitFullscreenElement ||
    (document as any).msFullscreenElement
  );
};

/**
 * 文本选择工具（从 useKit.ts 移过来并改进）
 * @param dom 目标DOM元素
 * @param callbackFun 选择变化回调函数
 */
export const useTextSelection = (dom: Element, callbackFun: (text: string) => void): (() => void) => {
  const handleSelectionChange = () => {
    const selection = window.getSelection();
    const selectedText = selection?.toString() || '';
    if (selectedText && selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const container = range.commonAncestorContainer;
      // 检查选择的文本是否在目标DOM中
      if (dom.contains(container)) {
        callbackFun(selectedText);
      }
    }
  };

  document.addEventListener('selectionchange', handleSelectionChange);
  
  // 返回清理函数
  return () => {
    document.removeEventListener('selectionchange', handleSelectionChange);
  };
};
