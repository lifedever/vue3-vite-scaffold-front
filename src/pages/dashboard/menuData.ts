import type { MenuItem } from '@/config/micro/menu';

/**
 * 自定义菜单数据示例
 * 展示如何创建自定义菜单配置，可以替代默认的 menuData.ts
 */
export const customMenuData: MenuItem[] = [
  {
    /** 菜单唯一标识符 */
    id: 'College',
    /** 菜单显示标题 */
    title: '学院',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-tachometer-alt',
    /** 微应用URL地址，绝对路径会在容器中加载对应组件 */
    url: '/dashboard/colleges',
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
    },
  },
  {
    id: 'Exam',
    title: '考场',
    icon: 'fa-solid fa-chart-bar',
    url: '/dashboard/exam',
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
  }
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
