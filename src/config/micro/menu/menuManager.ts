import type { MenuItem } from './types';
import { localMenuData } from './menuData';

/**
 * 菜单数据源类型
 */
export type MenuDataSource = 'local' | 'remote';

/**
 * 远程菜单配置
 */
export interface RemoteMenuConfig {
  /** 远程菜单API地址 */
  url: string;
  /** 请求方法 */
  method?: 'GET' | 'POST';
  /** 请求头 */
  headers?: Record<string, string>;
  /** 请求体（POST时使用） */
  body?: any;
  /** 超时时间（毫秒） */
  timeout?: number;
  /** 重试次数 */
  retryCount?: number;
  /** 缓存时间（毫秒），0表示不缓存 */
  cacheTime?: number;
}

/**
 * 菜单管理器配置
 */
export interface MenuManagerConfig {
  /** 数据源类型 */
  dataSource: MenuDataSource;
  /** 远程配置（当dataSource为remote时必需） */
  remoteConfig?: RemoteMenuConfig;
  /** 是否启用本地备用数据 */
  enableLocalFallback?: boolean;
  /** 调试模式 */
  debug?: boolean;
}

/**
 * 菜单数据管理器
 * 支持本地数据和远程数据加载，提供统一的菜单数据访问接口
 */
export class MenuManager {
  private config: MenuManagerConfig;
  private cachedMenus: MenuItem[] | null = null;
  private cacheTimestamp: number = 0;

  constructor(config: MenuManagerConfig) {
    this.config = {
      enableLocalFallback: true,
      debug: false,
      ...config,
    };
  }

  /**
   * 获取菜单数据
   * @returns Promise<MenuItem[]>
   */
  async getMenus(): Promise<MenuItem[]> {
    try {
      // 检查缓存
      if (this.isCacheValid()) {
        if (this.config.debug) {
          console.log('📋 使用缓存的菜单数据');
        }
        return this.cachedMenus!;
      }

      let menus: MenuItem[];

      if (this.config.dataSource === 'local') {
        menus = await this.getLocalMenus();
      } else {
        menus = await this.getRemoteMenus();
      }

      // 缓存数据
      this.cacheMenus(menus);

      if (this.config.debug) {
        console.log(`📋 成功加载 ${menus.length} 个菜单项 (${this.config.dataSource})`);
      }

      return menus;
    } catch (error) {
      console.error('❌ 菜单数据加载失败:', error);

      // 如果启用了本地备用数据，尝试使用本地数据
      if (this.config.enableLocalFallback && this.config.dataSource === 'remote') {
        console.log('🔄 使用本地备用菜单数据');
        return this.getLocalMenus();
      }

      throw error;
    }
  }

  /**
   * 获取本地菜单数据
   */
  private async getLocalMenus(): Promise<MenuItem[]> {
    // 模拟异步操作
    await new Promise(resolve => setTimeout(resolve, 10));
    return [...localMenuData];
  }

  /**
   * 获取远程菜单数据
   */
  private async getRemoteMenus(): Promise<MenuItem[]> {
    if (!this.config.remoteConfig) {
      throw new Error('远程配置未提供');
    }

    const { url, method = 'GET', headers = {}, body, timeout = 5000, retryCount = 3 } = this.config.remoteConfig;

    let lastError: Error | null = null;

    // 重试机制
    for (let i = 0; i <= retryCount; i++) {
      try {
        if (this.config.debug && i > 0) {
          console.log(`🔄 第 ${i} 次重试加载远程菜单数据`);
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);

        const response = await fetch(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...headers,
          },
          body: method === 'POST' ? JSON.stringify(body) : undefined,
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();

        // 验证数据格式
        if (!Array.isArray(data)) {
          throw new Error('远程菜单数据格式错误：应为数组');
        }

        // 验证菜单项格式
        const validatedMenus = this.validateMenuItems(data);

        return validatedMenus;
      } catch (error) {
        lastError = error as Error;
        if (i < retryCount) {
          // 等待一段时间后重试
          await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
        }
      }
    }

    throw lastError;
  }

  /**
   * 验证菜单项格式
   */
  private validateMenuItems(data: any[]): MenuItem[] {
    return data.map((item, index) => {
      if (!item.id || !item.title) {
        throw new Error(`菜单项 ${index} 缺少必需字段 id 或 title`);
      }

      return {
        id: item.id,
        title: item.title,
        icon: item.icon || 'fa-solid fa-circle',
        path: item.path,
        url: item.url,
        meta: {
          isMicroApp: item.meta?.isMicroApp ?? false,
          description: item.meta?.description || '',
          requireAuth: item.meta?.requireAuth ?? false,
          hidden: item.meta?.hidden ?? false,
          iframeConfig: item.meta?.iframeConfig || {},
          params: item.meta?.params || {},
        },
      } as MenuItem;
    });
  }

  /**
   * 检查缓存是否有效
   */
  private isCacheValid(): boolean {
    if (!this.cachedMenus || !this.config.remoteConfig?.cacheTime) {
      return false;
    }

    const now = Date.now();
    return (now - this.cacheTimestamp) < this.config.remoteConfig.cacheTime;
  }

  /**
   * 缓存菜单数据
   */
  private cacheMenus(menus: MenuItem[]): void {
    this.cachedMenus = menus;
    this.cacheTimestamp = Date.now();
  }

  /**
   * 清除缓存
   */
  clearCache(): void {
    this.cachedMenus = null;
    this.cacheTimestamp = 0;
    if (this.config.debug) {
      console.log('🗑️ 菜单缓存已清除');
    }
  }

  /**
   * 刷新菜单数据
   */
  async refreshMenus(): Promise<MenuItem[]> {
    this.clearCache();
    return this.getMenus();
  }

  /**
   * 更新配置
   */
  updateConfig(config: Partial<MenuManagerConfig>): void {
    this.config = { ...this.config, ...config };
    // 如果数据源改变，清除缓存
    if (config.dataSource) {
      this.clearCache();
    }
  }

  /**
   * 获取当前配置
   */
  getConfig(): MenuManagerConfig {
    return { ...this.config };
  }
}

/**
 * 默认菜单管理器实例
 */
export const defaultMenuManager = new MenuManager({
  dataSource: 'local',
  enableLocalFallback: true,
  debug: process.env.NODE_ENV === 'development',
});

/**
 * 创建远程菜单管理器
 */
export function createRemoteMenuManager(remoteConfig: RemoteMenuConfig): MenuManager {
  return new MenuManager({
    dataSource: 'remote',
    remoteConfig,
    enableLocalFallback: true,
    debug: process.env.NODE_ENV === 'development',
  });
}

/**
 * 便捷方法：获取菜单数据
 */
export async function getMenuData(manager?: MenuManager): Promise<MenuItem[]> {
  const menuManager = manager || defaultMenuManager;
  return menuManager.getMenus();
}
