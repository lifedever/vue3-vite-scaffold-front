import type { MenuItem } from './types';

/**
 * 本地菜单数据配置
 * 这里定义了所有的菜单项数据，可以被本地使用或作为远程数据的备用
 */
export const localMenuData: MenuItem[] = [
  // 相对路径微应用（容器内加载组件）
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

  // 外部URL微应用（iframe加载）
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

  // 演示菜单
  {
    /** 菜单唯一标识符 */
    id: 'demo-auto-routes',
    /** 菜单显示标题 */
    title: '自动路由演示',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-route',
    /** 本地路由路径（用于路由跳转时的path） */
    path: '/micro/demo-auto-routes',
    /** 微应用URL地址，相对路径会在容器中加载对应组件 */
    url: '/demo/auto-routes',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '自动路由生成器功能演示（相对路径，容器内加载）',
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
    id: 'demo-micro-frontend',
    /** 菜单显示标题 */
    title: '微前端演示',
    /** FontAwesome图标类名 */
    icon: 'fa-solid fa-cubes',
    /** 本地路由路径（用于路由跳转时的path） */
    path: '/micro/demo-micro-frontend',
    /** 微应用URL地址，相对路径会在容器中加载对应组件 */
    url: '/demo/micro-frontend',
    meta: {
      /** 是否为微应用：true=在app-container中展示，false=直接路由跳转 */
      isMicroApp: true,
      /** 菜单描述信息 */
      description: '微前端框架功能演示（相对路径，容器内加载）',
      /** 是否需要认证 */
      requireAuth: false,
      /** 是否隐藏菜单 */
      hidden: false,
      /** iframe配置（相对路径无需配置） */
      iframeConfig: {},
      /** 传递给微应用的参数 */
      params: {
        demo: 'micro-frontend',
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
