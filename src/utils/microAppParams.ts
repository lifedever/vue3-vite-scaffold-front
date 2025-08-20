// 微应用参数管理
export interface MicroAppParams {
  // 认证相关
  token?: string;
  userId?: string;
  userInfo?: Record<string, any>;
  
  // 应用配置
  theme?: 'light' | 'dark';
  lang?: string;
  
  // 业务参数
  module?: string;
  [key: string]: any;
}

// 参数管理类
export class MicroAppParamsManager {
  private static instance: MicroAppParamsManager;
  private globalParams: MicroAppParams = {};
  private appSpecificParams: Map<string, MicroAppParams> = new Map();

  private constructor() {
    this.initializeFromStorage();
  }

  static getInstance(): MicroAppParamsManager {
    if (!MicroAppParamsManager.instance) {
      MicroAppParamsManager.instance = new MicroAppParamsManager();
    }
    return MicroAppParamsManager.instance;
  }

  // 从localStorage初始化参数
  private initializeFromStorage() {
    try {
      const stored = localStorage.getItem('microAppGlobalParams');
      if (stored) {
        this.globalParams = JSON.parse(stored);
      }
    } catch (error) {
      console.warn('Failed to load global params from storage:', error);
    }
  }

  // 设置全局参数
  setGlobalParams(params: Partial<MicroAppParams>) {
    this.globalParams = { ...this.globalParams, ...params };
    this.saveToStorage();
  }

  // 获取全局参数
  getGlobalParams(): MicroAppParams {
    return { ...this.globalParams };
  }

  // 设置特定应用参数
  setAppParams(appId: string, params: Partial<MicroAppParams>) {
    const existing = this.appSpecificParams.get(appId) || {};
    this.appSpecificParams.set(appId, { ...existing, ...params });
  }

  // 获取特定应用参数
  getAppParams(appId: string): MicroAppParams {
    const appParams = this.appSpecificParams.get(appId) || {};
    return { ...this.globalParams, ...appParams };
  }

  // 构建URL参数
  buildUrlParams(appId: string, additionalParams?: Record<string, any>): string {
    const params = this.getAppParams(appId);
    const allParams = { ...params, ...additionalParams };
    
    const urlParams = new URLSearchParams();
    
    Object.entries(allParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        urlParams.append(key, String(value));
      }
    });

    return urlParams.toString();
  }

  // 构建完整URL
  buildFullUrl(baseUrl: string, appId: string, additionalParams?: Record<string, any>): string {
    const paramString = this.buildUrlParams(appId, additionalParams);
    const separator = baseUrl.includes('?') ? '&' : '?';
    return paramString ? `${baseUrl}${separator}${paramString}` : baseUrl;
  }

  // 保存到localStorage
  private saveToStorage() {
    try {
      localStorage.setItem('microAppGlobalParams', JSON.stringify(this.globalParams));
    } catch (error) {
      console.warn('Failed to save global params to storage:', error);
    }
  }

  // 清除参数
  clearParams(appId?: string) {
    if (appId) {
      this.appSpecificParams.delete(appId);
    } else {
      this.globalParams = {};
      this.appSpecificParams.clear();
      localStorage.removeItem('microAppGlobalParams');
    }
  }

  // 设置认证信息
  setAuthInfo(token: string, userId?: string, userInfo?: Record<string, any>) {
    this.setGlobalParams({
      token,
      userId,
      userInfo
    });
  }

  // 获取认证信息
  getAuthInfo() {
    return {
      token: this.globalParams.token,
      userId: this.globalParams.userId,
      userInfo: this.globalParams.userInfo
    };
  }

  // 检查是否已认证
  isAuthenticated(): boolean {
    return !!this.globalParams.token;
  }

  // 设置主题
  setTheme(theme: 'light' | 'dark') {
    this.setGlobalParams({ theme });
  }

  // 设置语言
  setLanguage(lang: string) {
    this.setGlobalParams({ lang });
  }
}

// 导出单例实例
export const microAppParamsManager = MicroAppParamsManager.getInstance();

// 便捷函数
export const setGlobalParams = (params: Partial<MicroAppParams>) => {
  microAppParamsManager.setGlobalParams(params);
};

export const getGlobalParams = () => {
  return microAppParamsManager.getGlobalParams();
};

export const setAppParams = (appId: string, params: Partial<MicroAppParams>) => {
  microAppParamsManager.setAppParams(appId, params);
};

export const getAppParams = (appId: string) => {
  return microAppParamsManager.getAppParams(appId);
};

/**
 * 构建微应用完整URL
 * @param baseUrl 基础URL，支持相对路径（如 /user）和绝对路径（如 https://example.com）
 * @param appId 应用ID
 * @param additionalParams 额外参数
 * @returns 完整的URL
 */
export const buildMicroAppUrl = (baseUrl: string, appId: string, additionalParams?: Record<string, any>) => {
  // 处理相对路径，自动添加当前域名
  let fullUrl = baseUrl;

  if (baseUrl.startsWith('/')) {
    // 相对路径，添加当前域名
    const currentOrigin = window.location.origin;
    fullUrl = `${currentOrigin}${baseUrl}`;
    console.log(`微应用 ${appId} 使用相对路径，转换为: ${fullUrl}`);
  } else if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
    // 既不是相对路径也不是完整URL，可能是域名，添加协议
    fullUrl = `https://${baseUrl}`;
    console.log(`微应用 ${appId} 自动添加协议: ${fullUrl}`);
  }

  return microAppParamsManager.buildFullUrl(fullUrl, appId, additionalParams);
};

export const setAuthInfo = (token: string, userId?: string, userInfo?: Record<string, any>) => {
  microAppParamsManager.setAuthInfo(token, userId, userInfo);
};

export const getAuthInfo = () => {
  return microAppParamsManager.getAuthInfo();
};

export default microAppParamsManager;
