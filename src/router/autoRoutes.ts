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
    dynamicSegments?: string[]; // 动态路由参数段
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

    console.log('📁 发现的Index.vue文件:', Object.keys(modules));

    Object.keys(modules).forEach(path => {
      const routeInfo = this.parseRoutePath(path);
      if (routeInfo) {
        console.log(`✅ 生成路由: ${routeInfo.name} -> ${routeInfo.path} (${path})`);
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
      } else {
        console.log(`❌ 跳过文件: ${path}`);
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

    const finalRoutes = this.buildRouteTree(routes);
    console.log('🚀 最终自动路由列表:', finalRoutes.map(r => ({
      name: r.name,
      path: r.path,
      dynamicSegments: r.meta?.dynamicSegments
    })));
    return finalRoutes;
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

    // 处理动态路由参数和生成路由路径
    const { routePath, routeName, dynamicSegments } = this.processRouteSegments(cleanPath);

    // 生成标题
    const lastSegment = cleanPath.split('/').pop();
    const title =
      cleanPath === ''
        ? '首页'
        : lastSegment
          ? this.formatSegmentTitle(lastSegment)
          : '';

    return {
      name: routeName,
      path: routePath,
      component: () => import(/* @vite-ignore */ filePath),
      meta: {
        title,
        requireAuth: false,
        order: cleanPath.split('/').length,
        dynamicSegments, // 记录动态参数段
      },
    };
  }

  // 处理路由段，支持动态参数
  private processRouteSegments(cleanPath: string): {
    routePath: string;
    routeName: string;
    dynamicSegments: string[];
  } {
    if (cleanPath === '') {
      return {
        routePath: '/',
        routeName: 'Home',
        dynamicSegments: [],
      };
    }

    const segments = cleanPath.split('/');
    const routeSegments: string[] = [];
    const nameSegments: string[] = [];
    const dynamicSegments: string[] = [];

    segments.forEach(segment => {
      if (segment.startsWith('_')) {
        // 动态参数段：_id -> :id
        const paramName = segment.slice(1); // 移除下划线
        routeSegments.push(`:${paramName}`);
        nameSegments.push(this.formatSegmentTitle(paramName));
        dynamicSegments.push(paramName);
      } else {
        // 普通段
        routeSegments.push(segment);
        nameSegments.push(this.formatSegmentTitle(segment));
      }
    });

    const routePath = '/' + routeSegments.join('/');
    const routeName = getRoutePrefix() + nameSegments.join('_');

    return {
      routePath,
      routeName,
      dynamicSegments,
    };
  }

  // 格式化段标题（首字母大写）
  private formatSegmentTitle(segment: string): string {
    return segment.charAt(0).toUpperCase() + segment.slice(1);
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

  // 构建路由树结构（扁平化处理，不构建嵌套）
  private buildRouteTree(routes: RouteRecordRaw[]): RouteRecordRaw[] {
    // 对于自动路由，我们采用扁平化结构，不构建父子嵌套
    // 这样可以确保每个Index.vue都能生成独立的路由
    return routes;
  }

  // 获取父级路径（保留方法以备将来使用）
  private getParentPath(path: string): string | null {
    const segments = path.split('/').filter(Boolean);
    if (segments.length <= 1) return null;

    const parentSegments = segments.slice(0, -1);
    return '/' + parentSegments.join('/');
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
