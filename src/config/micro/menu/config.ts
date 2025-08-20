import type { MenuItem, MenuConfig } from './types.ts';
import { getMenuData, defaultMenuManager, createRemoteMenuManager } from './menuManager';

/**
 * 获取菜单数据的统一接口
 * 支持本地数据和远程数据加载
 */
export async function getAllMenus(): Promise<MenuItem[]> {
  return getMenuData();
}

/**
 * 设置远程菜单配置
 * @param url 远程菜单API地址
 * @param options 其他配置选项
 */
export function setupRemoteMenus(url: string, options?: {
  method?: 'GET' | 'POST';
  headers?: Record<string, string>;
  timeout?: number;
  cacheTime?: number;
}) {
  const remoteManager = createRemoteMenuManager({
    url,
    method: options?.method || 'GET',
    headers: options?.headers || {},
    timeout: options?.timeout || 5000,
    cacheTime: options?.cacheTime || 5 * 60 * 1000, // 默认缓存5分钟
  });

  // 更新默认管理器配置
  defaultMenuManager.updateConfig({
    dataSource: 'remote',
    remoteConfig: remoteManager.getConfig().remoteConfig,
  });
}

/**
 * 重置为本地菜单数据
 */
export function resetToLocalMenus() {
  defaultMenuManager.updateConfig({
    dataSource: 'local',
  });
}

/**
 * 刷新菜单数据
 */
export async function refreshMenus(): Promise<MenuItem[]> {
  return defaultMenuManager.refreshMenus();
}

/**
 * 清除菜单缓存
 */
export function clearMenuCache() {
  defaultMenuManager.clearCache();
}

/**
 * 兼容性：保留原有的allMenus导出（已废弃，建议使用getAllMenus）
 * @deprecated 请使用 getAllMenus() 方法
 */
export const allMenus: MenuItem[] = [];

// 完整菜单配置（使用异步加载）
export const menuConfig: MenuConfig = {
  items: [], // 将通过getAllMenus()异步加载
  defaultActive: 'local-user', // 默认激活第一个微应用
  mode: 'vertical',
  collapse: false,
};

// 根据权限过滤菜单
export const filterMenusByAuth = (
  menus: MenuItem[],
  userPermissions: string[] = []
): MenuItem[] => {
  return menus.filter(menu => {
    if (menu.meta?.requireAuth && userPermissions.length === 0) {
      return false;
    }
    return !menu.meta?.hidden;
  });
};

// 根据ID查找菜单项
export const findMenuById = (
  menus: MenuItem[],
  id: string
): MenuItem | undefined => {
  return menus.find(menu => menu.id === id);
};

// 获取菜单参数
export const getMenuParams = (id: string): Record<string, any> => {
  // 这里可以根据菜单ID返回特定的参数
  const paramMap: Record<string, Record<string, any>> = {
    'local-user': { theme: 'light', lang: 'zh-CN' },
    'local-settings': { theme: 'light', lang: 'zh-CN' },
    dashboard: { theme: 'light', lang: 'zh-CN' },
  };

  return paramMap[id] || {};
};

export default {
  getAllMenus,
  setupRemoteMenus,
  resetToLocalMenus,
  refreshMenus,
  clearMenuCache,
  allMenus,
  menuConfig,
  filterMenusByAuth,
  findMenuById,
  getMenuParams,
};