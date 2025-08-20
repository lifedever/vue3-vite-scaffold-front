import { ref, computed } from 'vue';
import type { RouteRecordRaw, useRouter } from 'vue-router';
import { AutoRouteGenerator } from '@/router/autoRoutes';

/**
 * 微应用路由状态
 */
export interface MicroAppRouteState {
  /** 当前路径 */
  currentPath: string;
  /** 路由参数 */
  params: Record<string, string>;
  /** 查询参数 */
  query: Record<string, string>;
  /** 路由历史 */
  history: string[];
}

/**
 * 微应用路由管理器
 * 用于管理微应用内部的路由跳转，实现在容器内的路由切换
 */
export class MicroAppRouter {
  private routeMap: Map<string, () => Promise<any>> = new Map();
  private state = ref<MicroAppRouteState>({
    currentPath: '/',
    params: {},
    query: {},
    history: [],
  });

  constructor() {
    this.initializeRouteMap();
  }

  /**
   * 初始化路由映射表
   * 从自动路由生成器中获取所有路由信息
   */
  private initializeRouteMap() {
    console.log('🔄 初始化微应用路由映射...');
    
    // 使用自动路由生成器获取路由
    const generator = new AutoRouteGenerator({
      pagesDir: '/src/pages',
      recursive: true,
      excludeDirs: ['components', 'layouts'],
      routePrefix: 'Route_',
    });

    const routes = generator.generateRoutes();
    
    // 构建路由映射表
    this.buildRouteMap(routes);
    
    console.log('✅ 微应用路由映射初始化完成');
    console.log('📋 支持的路由:', Array.from(this.routeMap.keys()));
  }

  /**
   * 构建路由映射表
   */
  private buildRouteMap(routes: RouteRecordRaw[]) {
    routes.forEach(route => {
      if (route.path && route.component) {
        this.routeMap.set(route.path, route.component as () => Promise<any>);
        console.log(`📍 添加路由映射: ${route.path}`);
      }
      
      // 处理子路由
      if (route.children) {
        this.buildRouteMap(route.children);
      }
    });

    // 手动添加一些常用的路由映射
    const manualRoutes = {
      '/dashboard': () => import('@/pages/dashboard/Index.vue'),
      '/user': () => import('@/pages/user/Index.vue'),
      '/user/profile': () => import('@/pages/user/profile/Index.vue'),
      '/settings': () => import('@/pages/settings/Index.vue'),
      '/example': () => import('@/pages/example/Index.vue'),
      '/demo/auto-routes': () => import('@/pages/demo/auto-routes/Index.vue'),
      '/demo/micro-frontend': () => import('@/pages/demo/micro-frontend/Index.vue'),
    };

    Object.entries(manualRoutes).forEach(([path, component]) => {
      if (!this.routeMap.has(path)) {
        this.routeMap.set(path, component);
        console.log(`📍 手动添加路由映射: ${path}`);
      }
    });
  }

  /**
   * 获取路由组件
   */
  getRouteComponent(path: string): (() => Promise<any>) | null {
    // 精确匹配
    if (this.routeMap.has(path)) {
      return this.routeMap.get(path)!;
    }

    // 动态路由匹配
    for (const [routePath, component] of this.routeMap.entries()) {
      if (this.matchDynamicRoute(routePath, path)) {
        return component;
      }
    }

    console.warn(`❌ 未找到路由组件: ${path}`);
    return null;
  }

  /**
   * 匹配动态路由
   */
  private matchDynamicRoute(routePath: string, actualPath: string): boolean {
    const routeSegments = routePath.split('/');
    const actualSegments = actualPath.split('/');

    if (routeSegments.length !== actualSegments.length) {
      return false;
    }

    return routeSegments.every((segment, index) => {
      return segment.startsWith(':') || segment === actualSegments[index];
    });
  }

  /**
   * 解析路由参数
   */
  private parseRouteParams(routePath: string, actualPath: string): Record<string, string> {
    const routeSegments = routePath.split('/');
    const actualSegments = actualPath.split('/');
    const params: Record<string, string> = {};

    routeSegments.forEach((segment, index) => {
      if (segment.startsWith(':')) {
        const paramName = segment.slice(1);
        params[paramName] = actualSegments[index];
      }
    });

    return params;
  }

  /**
   * 导航到指定路径
   */
  push(path: string, query: Record<string, string> = {}) {
    console.log(`🧭 微应用路由跳转: ${this.state.value.currentPath} -> ${path}`);
    
    // 添加到历史记录
    if (this.state.value.currentPath !== path) {
      this.state.value.history.push(this.state.value.currentPath);
    }

    // 解析路径和参数
    const [pathname, search] = path.split('?');
    const searchParams = new URLSearchParams(search);
    const mergedQuery = { ...query };
    
    searchParams.forEach((value, key) => {
      mergedQuery[key] = value;
    });

    // 查找匹配的路由
    let matchedRoute = '';
    let params = {};
    
    for (const routePath of this.routeMap.keys()) {
      if (this.matchDynamicRoute(routePath, pathname)) {
        matchedRoute = routePath;
        params = this.parseRouteParams(routePath, pathname);
        break;
      }
    }

    // 更新状态
    this.state.value = {
      currentPath: pathname,
      params,
      query: mergedQuery,
      history: this.state.value.history,
    };
    // TODO 支持浏览器历史
    // TODO 支持页面刷新

    console.log('📊 微应用路由状态:', this.state.value);
  }

  /**
   * 替换当前路径
   */
  replace(path: string, query: Record<string, string> = {}) {
    // 不添加到历史记录
    const [pathname, search] = path.split('?');
    const searchParams = new URLSearchParams(search);
    const mergedQuery = { ...query };
    
    searchParams.forEach((value, key) => {
      mergedQuery[key] = value;
    });

    this.state.value.currentPath = pathname;
    this.state.value.query = mergedQuery;
  }

  /**
   * 后退
   */
  back() {
    if (this.state.value.history.length > 0) {
      const previousPath = this.state.value.history.pop()!;
      this.replace(previousPath);
    }
  }

  /**
   * 获取当前路由状态
   */
  get currentRoute() {
    return computed(() => this.state.value);
  }

  /**
   * 获取所有支持的路由
   */
  getSupportedRoutes(): string[] {
    return Array.from(this.routeMap.keys());
  }

  /**
   * 检查路由是否存在
   */
  hasRoute(path: string): boolean {
    return this.getRouteComponent(path) !== null;
  }
}

/**
 * 全局微应用路由管理器实例
 */
export const microAppRouter = new MicroAppRouter();
