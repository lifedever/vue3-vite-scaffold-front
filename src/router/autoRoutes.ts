import type { RouteRecordRaw } from 'vue-router';

export const getRoutePrefix = () => {
  return 'Route_';
};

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
    // 使用Vite的glob导入功能获取Vue组件
    const modules = (import.meta as any).glob('/src/pages/**/Index.vue');
    // 获取index.js配置文件
    const configModules = (import.meta as any).glob('/src/pages/**/index.js', {
      eager: true,
    });

    const routes: RouteRecordRaw[] = [];
    const configRoutes = new Map<string, RouteRecordRaw[]>();

    // 处理index.js配置文件
    Object.keys(configModules).forEach(configPath => {
      const dirPath = configPath
        .replace('/src/pages/', '')
        .replace('/index.js', '');
      const config = configModules[configPath];
      if (config.default && Array.isArray(config.default)) {
        configRoutes.set(dirPath, config.default);
      }
    });

    Object.keys(modules).forEach(path => {
      const routeInfo = this.parseRoutePath(path);
      if (routeInfo) {
        const dirPath = path
          .replace('/src/pages/', '')
          .replace('/Index.vue', '');

        // 检查是否有对应的index.js配置
        if (configRoutes.has(dirPath)) {
          // 使用index.js配置
          const customRoutes = configRoutes.get(dirPath)!;
          routes.push(...customRoutes);
        } else {
          // 使用约定生成的路由
          const route = this.createRoute(routeInfo, modules[path]);
          routes.push(route);
        }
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
    if (
      this.config.excludeDirs.some(exclude => cleanPath.startsWith(exclude))
    ) {
      return null;
    }

    // 生成路由路径
    const routePath = cleanPath === '' ? '/' : `/${cleanPath}`;

    // 生成路由名称
    const routeName =
      cleanPath === ''
        ? 'Home'
        : getRoutePrefix() +
          cleanPath
            .split('/')
            .map(segment => segment.charAt(0).toUpperCase() + segment.slice(1))
            .join('_');

    // 生成标题
    const lastSegment = cleanPath.split('/').pop();
    const title =
      cleanPath === ''
        ? '首页'
        : lastSegment
          ? lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1)
          : '';

    return {
      name: routeName,
      path: routePath,
      component: () => import(/* @vite-ignore */ filePath),
      meta: {
        title,
        requireAuth: false,
        order: cleanPath.split('/').length,
      },
    };
  }

  // 创建路由记录
  private createRoute(
    routeInfo: AutoRouteInfo,
    component: () => Promise<any>
  ): RouteRecordRaw {
    return {
      name: routeInfo.name,
      path: routeInfo.path,
      component,
      meta: routeInfo.meta,
    };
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

  // 获取所有路由列表
  public getAllRoutes(): RouteRecordRaw[] {
    return this.generateRoutes();
  }
}

// 默认配置
const defaultConfig: RouteGenerateConfig = {
  pagesDir: '/src/pages',
  recursive: true,
  excludeDirs: ['index'],
  routePrefix: '',
  defaultLayout: undefined,
};

// 生成自动路由
export const generateAutoRoutes = (
  config?: Partial<RouteGenerateConfig>
): RouteRecordRaw[] => {
  const finalConfig = { ...defaultConfig, ...config };
  const generator = new AutoRouteGenerator(finalConfig);
  return generator.generateRoutes();
};

// 获取所有路由列表
export const getAllRoutes = (
  config?: Partial<RouteGenerateConfig>
): RouteRecordRaw[] => {
  const finalConfig = { ...defaultConfig, ...config };
  const generator = new AutoRouteGenerator(finalConfig);
  return generator.getAllRoutes();
};

export default {
  AutoRouteGenerator,
  generateAutoRoutes,
  getAllRoutes,
};
