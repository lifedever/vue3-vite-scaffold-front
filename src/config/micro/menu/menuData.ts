import type { MenuItem } from './types';

/**
 * 本地菜单数据配置
 * 这里定义了所有的菜单项数据，可以被本地使用或作为远程数据的备用
 */
export const localMenuData: MenuItem[] = [
  // 相对路径微应用（容器内加载组件）
  {
    /** 菜单唯一标识符 */
    id: 'local-example',
    /** 菜单显示标题 */
    title: '示例页面',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-grid',
    path: '/micro/local-example',
    /** 微应用URL地址，绝对路径会在容器中加载对应组件 */
    url: '/micro-app/example',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '示例页面（绝对路径，容器内加载组件）',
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
    id: 'demo-auto-routes',
    /** 菜单显示标题 */
    title: '自动路由演示',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-route',
    path: '/micro/demo-auto-routes',
    /** 微应用URL地址，绝对路径会在容器中加载对应组件 */
    url: '/micro-app/demo/auto-routes',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '自动路由功能演示（绝对路径，容器内加载组件）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置（相对路径无需配置） */
      iframeConfig: {},
      /** 传递给微应用的参数 */
      params: {
        demo: 'auto-routes',
      },
    },
  },
  {
    /** 菜单唯一标识符 */
    id: 'demo-nested-routes',
    /** 菜单显示标题 */
    title: '嵌套路由演示',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-sitemap',
    path: '/micro/demo-nested-routes',
    /** 微应用URL地址，绝对路径会在容器中加载对应组件 */
    url: '/micro-app/demo/nested-routes',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '嵌套路由功能演示（绝对路径，容器内加载组件）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置（相对路径无需配置） */
      iframeConfig: {},
      /** 传递给微应用的参数 */
      params: {
        demo: 'nested-routes',
      },
    },
  },
  {
    /** 菜单唯一标识符 */
    id: 'debug-routes',
    /** 菜单显示标题 */
    title: '路由调试',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-bug',
    path: '/micro/debug-routes',
    /** 微应用URL地址，绝对路径会在容器中加载对应组件 */
    url: '/micro-app/debug/routes',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '路由调试工具（绝对路径，容器内加载组件）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置（相对路径无需配置） */
      iframeConfig: {},
      /** 传递给微应用的参数 */
      params: {
        debug: 'routes',
      },
    },
  },
  // 外部URL微应用（iframe加载）
  {
    /** 菜单唯一标识符 */
    id: 'micro-baidu',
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

export const getMenuData = (): MenuItem[] => {
  return localMenuData;
};
