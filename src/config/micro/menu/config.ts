import type { MenuItem, MenuConfig } from './types.ts';

// 微应用菜单配置
export const microAppMenus: MenuItem[] = [
  {
    id: 'dashboard',
    title: '仪表盘',
    icon: 'fa-solid fa-tachometer-alt',
    path: '/micro/dashboard',
    url: 'https://www.baidu.com',
    meta: {
      isMicroApp: true,
      order: 1,
      description: '系统概览和数据统计',
      params: {
        theme: 'light',
        lang: 'zh-CN'
      }
    }
  },
  {
    id: 'system',
    title: '系统管理',
    icon: 'fa-solid fa-cog',
    path: '/micro/system',
    url: 'https://element-plus.org',
    meta: {
      isMicroApp: true,
      order: 2,
      requireAuth: true,
      description: '系统配置和管理',
      params: {
        module: 'system'
      }
    }
  },
  {
    id: 'user',
    title: '用户管理',
    icon: 'fa-solid fa-users',
    path: '/micro/user',
    url: 'https://cn.vuejs.org',
    meta: {
      isMicroApp: true,
      order: 3,
      requireAuth: true,
      description: '用户信息管理',
      params: {
        module: 'user'
      }
    }
  },
  {
    id: 'analytics',
    title: '数据分析',
    icon: 'fa-solid fa-chart-bar',
    path: '/micro/analytics',
    url: 'https://echarts.apache.org/zh/index.html',
    meta: {
      isMicroApp: true,
      order: 4,
      description: '数据统计和分析',
      params: {
        module: 'analytics'
      }
    }
  }
];

// 本地页面菜单配置
export const localPageMenus: MenuItem[] = [
  {
    id: 'docs',
    title: '文档中心',
    icon: 'fa-solid fa-file-alt',
    path: '/docs',
    meta: {
      isMicroApp: false,
      order: 10,
      description: '系统文档和帮助'
    }
  },
  {
    id: 'settings',
    title: '个人设置',
    icon: 'fa-solid fa-cog',
    path: '/settings',
    meta: {
      isMicroApp: false,
      order: 11,
      description: '个人偏好设置'
    }
  }
];

// 完整菜单配置
export const menuConfig: MenuConfig = {
  items: [
    ...microAppMenus,
    ...localPageMenus
  ].sort((a, b) => (a.meta?.order || 0) - (b.meta?.order || 0)),
  defaultActive: 'dashboard',
  mode: 'vertical',
  collapse: false
};

// 根据权限过滤菜单
export const filterMenusByAuth = (menus: MenuItem[], userPermissions: string[] = []): MenuItem[] => {
  return menus.filter(menu => {
    if (menu.meta?.requireAuth && userPermissions.length === 0) {
      return false;
    }
    return !menu.meta?.hidden;
  });
};

// 根据ID查找菜单项
export const findMenuById = (menus: MenuItem[], id: string): MenuItem | null => {
  for (const menu of menus) {
    if (menu.id === id) {
      return menu;
    }
    if (menu.children) {
      const found = findMenuById(menu.children, id);
      if (found) return found;
    }
  }
  return null;
};

// 获取菜单的完整路径
export const getMenuPath = (menus: MenuItem[], id: string): MenuItem[] => {
  const path: MenuItem[] = [];
  
  const findPath = (items: MenuItem[], targetId: string, currentPath: MenuItem[]): boolean => {
    for (const item of items) {
      const newPath = [...currentPath, item];
      if (item.id === targetId) {
        path.push(...newPath);
        return true;
      }
      if (item.children && findPath(item.children, targetId, newPath)) {
        return true;
      }
    }
    return false;
  };
  
  findPath(menus, id, []);
  return path;
};

export default {
  microAppMenus,
  localPageMenus,
  menuConfig,
  filterMenusByAuth,
  findMenuById,
  getMenuPath,
};
