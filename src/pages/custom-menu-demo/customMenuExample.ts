import type { MenuItem } from '@/config/micro/menu';

/**
 * 自定义菜单数据示例
 * 展示如何创建自定义菜单配置，可以替代默认的 menuData.ts
 */
export const customMenuData: MenuItem[] = [
  {
    /** 菜单唯一标识符 */
    id: 'custom-dashboard',
    /** 菜单显示标题 */
    title: '自定义仪表板',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-tachometer-alt',
    /** 本地路由路径 */
    path: '/custom-menu-demo/custom/dashboard',
    /** 微应用URL地址，绝对路径会在容器中加载对应组件 */
    url: '/custom-menu-demo/custom/dashboard',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '自定义仪表板页面（演示自定义菜单）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置（相对路径无需配置） */
      iframeConfig: {},
      /** 传递给微应用的参数 */
      params: {
        theme: 'dark',
        customFlag: true,
      },
    },
  },
  {
    id: 'custom-analytics',
    title: '数据分析',
    icon: 'fa-solid fa-chart-bar',
    path: '/custom-menu-demo/custom/analytics',
    url: '/custom-menu-demo/custom/analytics',
    meta: {
      isMicroApp: true,
      description: '数据分析页面（演示自定义菜单）',
      requireAuth: false,
      hidden: false,
      iframeConfig: {},
      params: {
        dataSource: 'custom',
        refreshInterval: 30000,
      },
    },
  },
  {
    id: 'custom-external',
    title: 'GitHub',
    icon: 'fa-brands fa-github',
    path: '/micro/github',
    url: 'https://github.com',
    meta: {
      isMicroApp: true,
      description: 'GitHub 外部链接（演示iframe加载）',
      requireAuth: false,
      hidden: false,
      iframeConfig: {
        sandbox: 'allow-same-origin allow-scripts allow-forms',
        allowFullscreen: true,
      },
      params: {
        theme: 'dark',
      },
    },
  },
];

/**
 * 获取自定义菜单数据的函数
 * 可以在这里添加动态逻辑，比如根据用户权限过滤菜单等
 */
export const getCustomMenuData = (userRole?: string): MenuItem[] => {
  let menus = [...customMenuData];
  
  // 根据用户角色过滤菜单示例
  if (userRole === 'guest') {
    menus = menus.filter(menu => !menu.meta?.requireAuth);
  }
  
  return menus;
};

export default customMenuData;
