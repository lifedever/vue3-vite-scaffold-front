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
    // 获取Vue组件内容用于检测微应用框架
    const componentContents = (import.meta as any).glob('/src/pages/**/Index.vue', {
      query: '?raw',
      import: 'default',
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

          // 检查是否为微应用框架页面
          const componentContent = componentContents[path] || '';
          const isMicroAppFrameByContent = this.detectMicroAppFrame(componentContent);

          // 检查配置文件中是否标记为微应用框架
          const configPath = path.replace('/Index.vue', '/index.js');
          const config = configModules[configPath]?.default || {};
          const isMicroAppFrameByConfig = config.isMicroAppFrame === true;

          const isMicroAppFrame = isMicroAppFrameByContent || isMicroAppFrameByConfig;

          if (isMicroAppFrame) {
            route.meta = { ...route.meta, isMicroAppFrame: true };
            console.log(`🎯 检测到微应用框架页面: ${route.path} (${isMicroAppFrameByContent ? '内容检测' : '配置文件'})`);
          }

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

  // 处理路由段，支持动态参数和嵌套路由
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

  // 构建路由树结构（智能嵌套，支持微应用框架）
  private buildRouteTree(routes: RouteRecordRaw[]): RouteRecordRaw[] {
    console.log('🔧 构建智能嵌套路由结构...');

    // 按路径深度排序，确保父路由在前
    const sortedRoutes = routes.sort((a, b) => {
      const depthA = a.path.split('/').filter(Boolean).length;
      const depthB = b.path.split('/').filter(Boolean).length;
      return depthA - depthB;
    });

    const routeMap = new Map<string, RouteRecordRaw>();
    const rootRoutes: RouteRecordRaw[] = [];
    const processedPaths = new Set<string>();

    // 第一遍：创建所有路由的映射
    sortedRoutes.forEach(route => {
      routeMap.set(route.path, { ...route });
    });

    // 第二遍：构建嵌套关系
    sortedRoutes.forEach(route => {
      const parentPath = this.findBestParentPath(route.path, routeMap);

      if (parentPath && routeMap.has(parentPath)) {
        // 找到父路由，检查是否应该嵌套
        const parentRoute = routeMap.get(parentPath)!;
        const shouldNest = this.shouldNestRoute(parentRoute, route);

        if (shouldNest) {
          const childRoute = routeMap.get(route.path)!;

          if (!parentRoute.children) {
            parentRoute.children = [];
          }

          // 子路由路径改为相对路径
          const relativePath = this.getRelativePath(route.path, parentPath);
          childRoute.path = relativePath;

          parentRoute.children.push(childRoute);
          processedPaths.add(route.path);

          console.log(`📁 添加子路由: ${parentRoute.path} -> ${childRoute.path} (原路径: ${route.path})`);
        }
      }

      // 如果没有被处理为子路由，则作为根路由
      if (!processedPaths.has(route.path)) {
        rootRoutes.push(routeMap.get(route.path)!);
        processedPaths.add(route.path);
      }
    });

    console.log('✅ 智能嵌套路由构建完成，根路由数量:', rootRoutes.length);
    return rootRoutes;
  }

  // 获取父级路径
  private getParentPath(path: string): string | null {
    const segments = path.split('/').filter(Boolean);
    if (segments.length <= 1) return null;

    const parentSegments = segments.slice(0, -1);
    return '/' + parentSegments.join('/');
  }

  // 检测是否为微应用框架页面
  private detectMicroAppFrame(componentContent: string): boolean {
    // 检查组件内容是否包含 <micro-layout> 标签
    const microLayoutRegex = /<micro-layout[\s>]/i;
    const importMicroLayoutRegex = /import.*micro-layout/i;

    // 检查是否导入了 MicroAppPage 组件（间接引用）
    const microAppPageRegex = /<micro-app-page[\s>]/i;
    const importMicroAppPageRegex = /import.*MicroAppPage/i;

    return microLayoutRegex.test(componentContent) ||
           importMicroLayoutRegex.test(componentContent) ||
           microAppPageRegex.test(componentContent) ||
           importMicroAppPageRegex.test(componentContent);
  }

  // 查找最佳父路由路径
  private findBestParentPath(childPath: string, routeMap: Map<string, RouteRecordRaw>): string | null {
    const segments = childPath.split('/').filter(Boolean);

    // 从最近的父路径开始查找
    for (let i = segments.length - 1; i > 0; i--) {
      const parentSegments = segments.slice(0, i);
      const parentPath = '/' + parentSegments.join('/');

      if (routeMap.has(parentPath)) {
        return parentPath;
      }
    }

    return null;
  }

  // 判断是否应该嵌套路由
  private shouldNestRoute(parentRoute: RouteRecordRaw, childRoute: RouteRecordRaw): boolean {
    // 如果父路由是微应用框架页面，则应该嵌套
    if (parentRoute.meta?.isMicroAppFrame) {
      console.log(`🎯 微应用框架页面 ${parentRoute.path} 将嵌套子路由 ${childRoute.path}`);
      return true;
    }

    // 如果父路由包含 <router-view>，则应该嵌套（这里简化判断）
    // 实际项目中可以通过检查组件内容来判断
    const parentName = parentRoute.name?.toString() || '';
    const hasRouterView = ['Route_System', 'Route_User'].includes(parentName);

    if (hasRouterView) {
      console.log(`📍 检测到包含router-view的父路由 ${parentRoute.path} 将嵌套子路由 ${childRoute.path}`);
      return true;
    }

    return false;
  }

  // 获取相对路径
  private getRelativePath(childPath: string, parentPath: string): string {
    const childSegments = childPath.split('/').filter(Boolean);
    const parentSegments = parentPath.split('/').filter(Boolean);

    // 获取子路径相对于父路径的部分
    const relativeSegments = childSegments.slice(parentSegments.length);
    return relativeSegments.join('/');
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
