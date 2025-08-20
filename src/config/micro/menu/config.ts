import type { MenuItem, MenuConfig } from './types.ts';

/**
 * 微应用菜单配置
 * 注意：某些网站可能不允许被iframe嵌入，会导致加载失败
 * 建议使用支持嵌入的网站或自己的微应用
 */
export const microAppMenus: MenuItem[] = [
  {
    id: 'local-user',
    title: '用户管理',
    icon: 'fa-solid fa-user',
    path: '/micro/local-user',
    url: '/user', // 相对路径，在容器中加载组件
    meta: {
      isMicroApp: true,
      order: 1,
      description: '用户管理页面（相对路径，容器内加载）',
      // iframe配置（无需特殊配置）
      params: {
        theme: 'light',
        lang: 'zh-CN',
      },
    },
  },
  {
    id: 'local-settings',
    title: '系统设置',
    icon: 'fa-solid fa-cog',
    path: '/micro/local-settings',
    url: '/settings', // 相对路径，在容器中加载组件
    meta: {
      isMicroApp: true,
      order: 2,
      description: '系统设置页面（相对路径，容器内加载）',
      // iframe配置（无需特殊配置）
      params: {
        theme: 'light',
        lang: 'zh-CN',
      },
    },
  },
  {
    id: 'dashboard',
    title: '百度',
    icon: 'fa-solid fa-tachometer-alt',
    path: '/micro/dashboard',
    url: 'https://www.baidu.com', 
    meta: {
      isMicroApp: true,
      order: 3,
      description: '百度首页（外部网站示例）',
      // iframe配置（无需特殊配置）
      // 传递给子应用的参数
      params: {
        theme: 'light',
        lang: 'zh-CN',
      },
    },
  },
  {
    id: 'vue-shj',
    title: '生活家',
    icon: 'fa-solid fa-book',
    path: '/micro/vue-docs',
    url: 'https://shj-xbd-fl-svc.mengniu.cn/', // Vue.js官方文档，支持嵌入
    meta: {
      isMicroApp: true,
      order: 2,
      requireAuth: false,
      description: 'Vue.js官方文档',
      // iframe配置（无需特殊配置）
      params: {
        module: 'docs',
      },
    },
  },
  {
    id: 'github',
    title: 'GitHub',
    icon: 'fa-brands fa-github',
    path: '/micro/github',
    url: 'https://github.com', // GitHub，可能会有跨域限制
    meta: {
      isMicroApp: true,
      order: 3,
      description: 'GitHub代码仓库',
      // iframe配置（无需特殊配置）
      params: {
        module: 'github',
      },
    },
  },
  {
    id: 'analytics',
    title: '数据分析',
    icon: 'fa-solid fa-chart-bar',
    path: '/micro/analytics',
    url: 'https://echarts.apache.org/examples/zh/index.html', // ECharts示例页面
    meta: {
      isMicroApp: true,
      order: 4,
      description: '数据统计和分析',
      // iframe配置（无需特殊配置）
      params: {
        module: 'analytics',
      },
    },
  },
];

// 本地页面菜单配置
export const localPageMenus: MenuItem[] = [
  {
    id: 'docs',
    title: '仪表盘',
    icon: 'fa-solid fa-dashboard',
    path: '/dashboard',
    meta: {
      isMicroApp: false,
      order: 10,
      description: '系统文档和帮助',
    },
  },
  {
    id: 'settings',
    title: '个人设置',
    icon: 'fa-solid fa-cog',
    path: '/user/profile',
    meta: {
      isMicroApp: false,
      order: 11,
      description: '个人偏好设置',
    },
  },
];

// 完整菜单配置
export const menuConfig: MenuConfig = {
  items: [...microAppMenus, ...localPageMenus].sort(
    (a, b) => (a.meta?.order || 0) - (b.meta?.order || 0)
  ),
  defaultActive: 'dashboard',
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
): MenuItem | null => {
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

  const findPath = (
    items: MenuItem[],
    targetId: string,
    currentPath: MenuItem[]
  ): boolean => {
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
