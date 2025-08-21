// 微应用状态管理
export interface MicroAppState {
  // 当前激活的应用ID
  activeAppId: string;
  // 应用的URL状态
  appUrls: Record<string, string>;
  // 应用的滚动位置
  scrollPositions: Record<string, { x: number; y: number }>;
  // 应用的表单数据
  formData: Record<string, any>;
  // 最后访问时间
  lastAccessTime: number;
  // 应用的自定义状态
  customStates: Record<string, any>;
}

// 状态管理类
export class MicroAppStateManager {
  private static instance: MicroAppStateManager;
  private storageKey = 'microAppState';
  private state: MicroAppState;

  private constructor() {
    this.state = this.loadFromStorage();
  }

  static getInstance(): MicroAppStateManager {
    if (!MicroAppStateManager.instance) {
      MicroAppStateManager.instance = new MicroAppStateManager();
    }
    return MicroAppStateManager.instance;
  }

  // 从localStorage加载状态
  private loadFromStorage(): MicroAppState {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const parsedState = JSON.parse(stored);
        // 检查状态是否过期（24小时）
        const now = Date.now();
        if (now - parsedState.lastAccessTime < 24 * 60 * 60 * 1000) {
          return parsedState;
        }
      }
    } catch (error) {
      console.warn('Failed to load micro app state from storage:', error);
    }

    // 返回默认状态
    return {
      activeAppId: '',
      appUrls: {},
      scrollPositions: {},
      formData: {},
      lastAccessTime: Date.now(),
      customStates: {}
    };
  }

  // 保存状态到localStorage
  private saveToStorage() {
    try {
      this.state.lastAccessTime = Date.now();
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (error) {
      console.warn('Failed to save micro app state to storage:', error);
    }
  }

  // 设置当前激活的应用
  setActiveApp(appId: string) {
    this.state.activeAppId = appId;
    this.saveToStorage();
  }

  // 获取当前激活的应用
  getActiveApp(): string {
    return this.state.activeAppId;
  }

  // 设置应用URL状态
  setAppUrl(appId: string, url: string) {
    this.state.appUrls[appId] = url;
    this.saveToStorage();
  }

  // 获取应用URL状态
  getAppUrl(appId: string): string | undefined {
    return this.state.appUrls[appId];
  }

  // 设置应用滚动位置
  setScrollPosition(appId: string, x: number, y: number) {
    this.state.scrollPositions[appId] = { x, y };
    this.saveToStorage();
  }

  // 获取应用滚动位置
  getScrollPosition(appId: string): { x: number; y: number } | undefined {
    return this.state.scrollPositions[appId];
  }

  // 设置应用表单数据
  setFormData(appId: string, data: any) {
    this.state.formData[appId] = data;
    this.saveToStorage();
  }

  // 获取应用表单数据
  getFormData(appId: string): any {
    return this.state.formData[appId];
  }

  // 设置自定义状态
  setCustomState(appId: string, key: string, value: any) {
    if (!this.state.customStates[appId]) {
      this.state.customStates[appId] = {};
    }
    this.state.customStates[appId][key] = value;
    this.saveToStorage();
  }

  // 获取自定义状态
  getCustomState(appId: string, key: string): any {
    return this.state.customStates[appId]?.[key];
  }

  // 清除应用状态
  clearAppState(appId: string) {
    delete this.state.appUrls[appId];
    delete this.state.scrollPositions[appId];
    delete this.state.formData[appId];
    delete this.state.customStates[appId];
    
    if (this.state.activeAppId === appId) {
      this.state.activeAppId = '';
    }
    
    this.saveToStorage();
  }

  // 清除所有状态
  clearAllStates() {
    this.state = {
      activeAppId: '',
      appUrls: {},
      scrollPositions: {},
      formData: {},
      lastAccessTime: Date.now(),
      customStates: {}
    };
    this.saveToStorage();
  }

  // 获取完整状态
  getState(): MicroAppState {
    return { ...this.state };
  }

  // 监听页面卸载，保存当前状态
  setupBeforeUnloadListener() {
    window.addEventListener('beforeunload', () => {
      this.saveToStorage();
    });
  }

  // 监听页面可见性变化
  setupVisibilityChangeListener() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.saveToStorage();
      }
    });
  }

  // 定期保存状态
  setupPeriodicSave(interval: number = 30000) { // 默认30秒
    setInterval(() => {
      this.saveToStorage();
    }, interval);
  }
}

// 导出单例实例
export const microAppStateManager = MicroAppStateManager.getInstance();

// 便捷函数
export const setActiveApp = (appId: string) => {
  microAppStateManager.setActiveApp(appId);
};

export const getActiveApp = () => {
  return microAppStateManager.getActiveApp();
};

export const setAppUrl = (appId: string, url: string) => {
  microAppStateManager.setAppUrl(appId, url);
};

export const getAppUrl = (appId: string) => {
  return microAppStateManager.getAppUrl(appId);
};

export const setScrollPosition = (appId: string, x: number, y: number) => {
  microAppStateManager.setScrollPosition(appId, x, y);
};

export const getScrollPosition = (appId: string) => {
  return microAppStateManager.getScrollPosition(appId);
};

export const clearAppState = (appId: string) => {
  microAppStateManager.clearAppState(appId);
};

export const clearAllStates = () => {
  microAppStateManager.clearAllStates();
};

// 初始化监听器
microAppStateManager.setupBeforeUnloadListener();
microAppStateManager.setupVisibilityChangeListener();
microAppStateManager.setupPeriodicSave();

export default microAppStateManager;
