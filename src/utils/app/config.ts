/**
 * 应用相关工具集
 * 提供应用配置、环境信息、版本管理等工具
 */

/**
 * 获取应用名称
 * @returns 应用名称
 */
export const getAppName = (): string => {
  return import.meta.env.VITE_APP_NAME || 'Vue3 Vite App';
};

/**
 * 获取应用版本
 * @returns 应用版本号
 */
export const getAppVersion = (): string => {
  return import.meta.env.VITE_APP_VERSION || '1.0.0';
};

/**
 * 获取构建环境
 * @returns 构建环境 (development/staging/production)
 */
export const getBuildEnv = (): string => {
  return import.meta.env.MODE || 'development';
};

/**
 * 判断是否为开发环境
 * @returns 是否为开发环境
 */
export const isDevelopment = (): boolean => {
  return getBuildEnv() === 'development';
};

/**
 * 判断是否为生产环境
 * @returns 是否为生产环境
 */
export const isProduction = (): boolean => {
  return getBuildEnv() === 'production';
};

/**
 * 判断是否为测试环境
 * @returns 是否为测试环境
 */
export const isStaging = (): boolean => {
  return getBuildEnv() === 'staging';
};

/**
 * 获取API基础URL
 * @returns API基础URL
 */
export const getApiBaseUrl = (): string => {
  return import.meta.env.VITE_API_BASE_URL || '/api';
};

/**
 * 获取所有环境变量信息
 * @returns 环境变量对象
 */
export const getEnvInfo = () => {
  return {
    appName: getAppName(),
    appVersion: getAppVersion(),
    buildEnv: getBuildEnv(),
    apiBaseUrl: getApiBaseUrl(),
    isDevelopment: isDevelopment(),
    isProduction: isProduction(),
    isStaging: isStaging(),
    baseUrl: import.meta.env.BASE_URL,
    mode: import.meta.env.MODE,
    // 其他可能有用的环境变量
    nodeEnv: import.meta.env.NODE_ENV,
  };
};

/**
 * 打印应用信息到控制台（开发环境专用）
 */
export const logAppInfo = (): void => {
  if (isDevelopment()) {
    const info = getEnvInfo();
    console.group('🚀 Application Info');
    console.log('📱 App Name:', info.appName);
    console.log('🏷️  Version:', info.appVersion);
    console.log('🌍 Environment:', info.buildEnv);
    console.log('🔗 API Base URL:', info.apiBaseUrl);
    console.log('📁 Base URL:', info.baseUrl);
    console.groupEnd();
  }
};

/**
 * 设置页面标题
 * @param title 页面标题
 * @param suffix 标题后缀，默认为应用名称
 */
export const setPageTitle = (title: string, suffix?: string): void => {
  const appName = suffix || getAppName();
  document.title = title ? `${title} - ${appName}` : appName;
};

/**
 * 获取当前页面的完整URL
 * @returns 完整URL
 */
export const getCurrentUrl = (): string => {
  return window.location.href;
};

/**
 * 获取当前页面的路径
 * @returns 页面路径
 */
export const getCurrentPath = (): string => {
  return window.location.pathname;
};
