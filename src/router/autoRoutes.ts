import type { RouteRecordRaw } from 'vue-router';

// 路由生成配置
export interface RouteGenerateConfig {
  // 页面目录路径
  pagesDir: string;
  // 是否递归扫描子目录
  recursive: boolean;
  // 排除的目录
  excludeDirs: string[];
  // 路由前缀
  routePrefix: string;
  // 默认布局组件
  defaultLayout?: () => Promise<any>;
}

// 自动生成的路由信息
export interface AutoRouteInfo {
  name: string;
  path: string;
  component: () => Promise<any>;
  meta?: {
    title?: string;
    requireAuth?: boolean;
    layout?: string;
    order?: number;
    [key: string]: any;
  };
  children?: AutoRouteInfo[];
}

// 路由生成器类
export class AutoRouteGenerator {
  private config: RouteGenerateConfig;

  constructor(config: RouteGenerateConfig) {
    this.config = config;
  }

  // 生成路由
  generateRoutes(): RouteRecordRaw[] {
    // 使用Vite的glob导入功能
    const modules = import.meta.glob('/src/pages/**/Index.vue');
    const routes: RouteRecordRaw[] = [];

    Object.keys(modules).forEach(path => {
      const routeInfo = this.parseRoutePath(path);
      if (routeInfo) {
        const route = this.createRoute(routeInfo, modules[path]);
        routes.push(route);
      }
    });

    // 按路径深度和名称排序
    routes.sort((a, b) => {
      const depthA = a.path.split('/').length;
      const depthB = b.path.split('/').length;
      if (depthA !== depthB) {
        return depthA - depthB;
      }
      return a.path.localeCompare(b.path);
    });

    return this.buildRouteTree(routes);
  }

  // 解析路由路径
  private parseRoutePath(filePath: string): AutoRouteInfo | null {
    // 移除文件扩展名和Index.vue
    const cleanPath = filePath
      .replace('/src/pages/', '')
      .replace('/Index.vue', '');

    // 检查是否在排除列表中
    if (this.config.excludeDirs.some(exclude => cleanPath.startsWith(exclude))) {
      return null;
    }

    // 生成路由路径
    const routePath = cleanPath === '' ? '/' : `/${cleanPath}`;
    
    // 生成路由名称
    const routeName = cleanPath === '' ? 'Home' : 
      cleanPath.split('/').map(segment => 
        segment.charAt(0).toUpperCase() + segment.slice(1)
      ).join('_');

    // 生成标题
    const title = cleanPath === '' ? '首页' : 
      cleanPath.split('/').pop()?.charAt(0).toUpperCase() + 
      cleanPath.split('/').pop()?.slice(1) || '';

    return {
      name: routeName,
      path: this.config.routePrefix + routePath,
      component: () => import(/* @vite-ignore */ filePath),
      meta: {
        title,
        requireAuth: false,
        order: cleanPath.split('/').length
      }
    };
  }

  // 创建路由记录
  private createRoute(routeInfo: AutoRouteInfo, component: () => Promise<any>): RouteRecordRaw {
    const route: RouteRecordRaw = {
      name: routeInfo.name,
      path: routeInfo.path,
      component,
      meta: routeInfo.meta
    };

    return route;
  }

  // 构建路由树结构
  private buildRouteTree(routes: RouteRecordRaw[]): RouteRecordRaw[] {
    const routeMap = new Map<string, RouteRecordRaw>();
    const rootRoutes: RouteRecordRaw[] = [];

    // 创建路由映射
    routes.forEach(route => {
      routeMap.set(route.path, route);
    });

    // 构建父子关系
    routes.forEach(route => {
      const parentPath = this.getParentPath(route.path);
      
      if (parentPath && routeMap.has(parentPath)) {
        const parent = routeMap.get(parentPath)!;
        if (!parent.children) {
          parent.children = [];
        }
        parent.children.push(route);
      } else {
        rootRoutes.push(route);
      }
    });

    return rootRoutes;
  }

  // 获取父级路径
  private getParentPath(path: string): string | null {
    const segments = path.split('/').filter(Boolean);
    if (segments.length <= 1) return null;
    
    const parentSegments = segments.slice(0, -1);
    return this.config.routePrefix + '/' + parentSegments.join('/');
  }
}

// 默认配置
const defaultConfig: RouteGenerateConfig = {
  pagesDir: '/src/pages',
  recursive: true,
  excludeDirs: ['login', 'server-error', 'version', 'micro'],
  routePrefix: '/pages',
  defaultLayout: undefined
};

// 生成自动路由
export const generateAutoRoutes = (config?: Partial<RouteGenerateConfig>): RouteRecordRaw[] => {
  const finalConfig = { ...defaultConfig, ...config };
  const generator = new AutoRouteGenerator(finalConfig);
  return generator.generateRoutes();
};

// 创建示例页面的路由信息
export const createExampleRoutes = (): RouteRecordRaw[] => {
  return [
    {
      name: 'Pages_Dashboard',
      path: '/pages/dashboard',
      component: () => import('@/pages/dashboard/Index.vue'),
      meta: {
        title: '仪表盘',
        requireAuth: true,
        order: 1
      }
    },
    {
      name: 'Pages_User',
      path: '/pages/user',
      component: () => import('@/pages/user/Index.vue'),
      meta: {
        title: '用户管理',
        requireAuth: true,
        order: 2
      },
      children: [
        {
          name: 'Pages_User_Profile',
          path: '/pages/user/profile',
          component: () => import('@/pages/user/profile/Index.vue'),
          meta: {
            title: '用户资料',
            requireAuth: true,
            order: 1
          }
        },
        {
          name: 'Pages_User_Settings',
          path: '/pages/user/settings',
          component: () => import('@/pages/user/settings/Index.vue'),
          meta: {
            title: '用户设置',
            requireAuth: true,
            order: 2
          }
        }
      ]
    },
    {
      name: 'Pages_System',
      path: '/pages/system',
      component: () => import('@/pages/system/Index.vue'),
      meta: {
        title: '系统管理',
        requireAuth: true,
        order: 3
      }
    }
  ];
};

export default {
  AutoRouteGenerator,
  generateAutoRoutes,
  createExampleRoutes
};
