import type { MenuItem, MenuConfig } from './types.ts';

/**
 * 统一菜单配置
 * 通过 isMicroApp 属性区分：
 * - true: 微应用，在 app-container 中展示（相对路径加载组件，绝对路径使用iframe）
 * - false: 本地页面，直接路由跳转
 * 菜单顺序按数组元素顺序展示，无需 order 属性
 */
export const allMenus: MenuItem[] = [
  {
    /** 菜单唯一标识符 */
    id: 'local-user',
    /** 菜单显示标题 */
    title: '用户管理',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-user',
    /** 本地路由路径（用于路由跳转时的path） */
    path: '/micro/local-user',
    /** 微应用URL地址，相对路径会在容器中加载对应组件 */
    url: '/user',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '用户管理页面（相对路径，容器内加载组件）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置（相对路径无需配置） */
      iframeConfig: {},
      /** 传递给微应用的参数 */
      params: {
        theme: 'light',
        lang: 'zh-CN',
      },
    },
  },
  {
    /** 菜单唯一标识符 */
    id: 'local-settings',
    /** 菜单显示标题 */
    title: '系统设置',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-cog',
    /** 本地路由路径（用于路由跳转时的path） */
    path: '/micro/local-settings',
    /** 微应用URL地址，相对路径会在容器中加载对应组件 */
    url: '/settings',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '系统设置页面（相对路径，容器内加载组件）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置（相对路径无需配置） */
      iframeConfig: {},
      /** 传递给微应用的参数 */
      params: {
        theme: 'light',
        lang: 'zh-CN',
      },
    },
  },
  {
    /** 菜单唯一标识符 */
    id: 'dashboard',
    /** 菜单显示标题 */
    title: '百度',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-tachometer-alt',
    /** 本地路由路径（用于路由跳转时的path） */
    path: '/micro/dashboard',
    /** 微应用URL地址，绝对路径会使用iframe加载 */
    url: 'https://www.baidu.com',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '百度首页（外部网站，iframe加载）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置 */
      iframeConfig: {
        sandbox: 'allow-same-origin allow-scripts allow-forms',
        allowFullscreen: true,
      },
      /** 传递给微应用的参数 */
      params: {
        theme: 'light',
        lang: 'zh-CN',
      },
    },
  },
  {
    /** 菜单唯一标识符 */
    id: 'vue-shj',
    /** 菜单显示标题 */
    title: '生活家',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-book',
    /** 本地路由路径（用于路由跳转时的path） */
    path: '/micro/vue-docs',
    /** 微应用URL地址，绝对路径会使用iframe加载 */
    url: 'https://shj-xbd-fl-svc.mengniu.cn/',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '生活家系统（外部网站，iframe加载）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置 */
      iframeConfig: {
        sandbox: 'allow-same-origin allow-scripts allow-forms',
        allowFullscreen: true,
      },
      /** 传递给微应用的参数 */
      params: {
        module: 'docs',
      },
    },
  },
  {
    /** 菜单唯一标识符 */
    id: 'github',
    /** 菜单显示标题 */
    title: 'GitHub',
    /** FontAwesome图标类名 */
    icon: 'fa-brands fa-github',
    /** 本地路由路径（用于路由跳转时的path） */
    path: '/micro/github',
    /** 微应用URL地址，绝对路径会使用iframe加载 */
    url: 'https://github.com',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: 'GitHub代码仓库（外部网站，iframe加载）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置 */
      iframeConfig: {
        sandbox: 'allow-same-origin allow-scripts allow-forms allow-popups',
        allowFullscreen: true,
      },
      /** 传递给微应用的参数 */
      params: {
        module: 'github',
      },
    },
  },
  {
    /** 菜单唯一标识符 */
    id: 'analytics',
    /** 菜单显示标题 */
    title: '数据分析',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-chart-bar',
    /** 本地路由路径（用于路由跳转时的path） */
    path: '/micro/analytics',
    /** 微应用URL地址，绝对路径会使用iframe加载 */
    url: 'https://echarts.apache.org/examples/zh/index.html',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: 'ECharts数据分析示例（外部网站，iframe加载）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置 */
      iframeConfig: {
        sandbox: 'allow-same-origin allow-scripts allow-forms',
        allowFullscreen: true,
      },
      /** 传递给微应用的参数 */
      params: {
        module: 'analytics',
      },
    },
  },

  // 本地页面菜单（直接路由跳转）
  {
    /** 菜单唯一标识符 */
    id: 'docs',
    /** 菜单显示标题 */
    title: '仪表盘',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-dashboard',
    /** 本地路由路径 */
    path: '/dashboard',
    /** 本地页面无需url */
    url: undefined,
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: false,
      /** 菜单描述信息 */
      description: '系统仪表盘（本地页面，直接路由跳转）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** 本地页面无需iframe配置 */
      iframeConfig: undefined,
      /** 本地页面无需参数 */
      params: undefined,
    },
  },
  {
    /** 菜单唯一标识符 */
    id: 'settings',
    /** 菜单显示标题 */
    title: '个人设置',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-cog',
    /** 本地路由路径 */
    path: '/user/profile',
    /** 本地页面无需url */
    url: undefined,
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: false,
      /** 菜单描述信息 */
      description: '个人偏好设置（本地页面，直接路由跳转）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** 本地页面无需iframe配置 */
      iframeConfig: undefined,
      /** 本地页面无需参数 */
      params: undefined,
    },
  },
];

// 完整菜单配置（按数组顺序展示，无需排序）
export const menuConfig: MenuConfig = {
  items: allMenus, // 直接使用allMenus，按数组顺序展示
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
  allMenus,
  menuConfig,
  filterMenusByAuth,
  findMenuById,
  getMenuPath,
};
