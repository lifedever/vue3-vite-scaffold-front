import { inject, computed } from 'vue';
import type { MicroAppRouter } from '@/utils/microAppRouter';

/**
 * 微应用路由组合式函数
 * 用于在微应用组件中进行路由操作
 */
export function useMicroAppRouter() {
  // 从父组件注入微应用路由器
  const microAppRouter = inject<MicroAppRouter>('microAppRouter');

  if (!microAppRouter) {
    console.warn('⚠️ 微应用路由器未找到，可能不在微应用环境中');
    return {
      currentRoute: computed(() => null),
      push: () => {},
      replace: () => {},
      back: () => {},
      hasRoute: () => false,
      isInMicroApp: false,
    };
  }

  /**
   * 导航到指定路径
   * @param path 目标路径
   * @param query 查询参数
   */
  const push = (path: string, query?: Record<string, string>) => {
    console.log(`🧭 微应用路由跳转: ${path}`);
    microAppRouter.push(path, query);
  };

  /**
   * 替换当前路径
   * @param path 目标路径
   * @param query 查询参数
   */
  const replace = (path: string, query?: Record<string, string>) => {
    console.log(`🔄 微应用路由替换: ${path}`);
    microAppRouter.replace(path, query);
  };

  /**
   * 后退
   */
  const back = () => {
    console.log('⬅️ 微应用路由后退');
    microAppRouter.back();
  };

  /**
   * 检查路由是否存在
   * @param path 路径
   */
  const hasRoute = (path: string): boolean => {
    return microAppRouter.hasRoute(path);
  };

  /**
   * 获取当前路由信息
   */
  const currentRoute = microAppRouter.currentRoute;

  /**
   * 创建路由链接
   * @param path 路径
   * @param query 查询参数
   */
  const createRouteLink = (path: string, query?: Record<string, string>) => {
    const queryString = query ? '?' + new URLSearchParams(query).toString() : '';
    return path + queryString;
  };

  /**
   * 检查当前路径是否匹配
   * @param path 要检查的路径
   */
  const isCurrentPath = (path: string): boolean => {
    return currentRoute.value?.currentPath === path;
  };

  /**
   * 获取路由参数
   * @param key 参数键
   */
  const getParam = (key: string): string | undefined => {
    return currentRoute.value?.params[key];
  };

  /**
   * 获取查询参数
   * @param key 参数键
   */
  const getQuery = (key: string): string | undefined => {
    return currentRoute.value?.query[key];
  };

  return {
    // 状态
    currentRoute,
    isInMicroApp: true,
    
    // 导航方法
    push,
    replace,
    back,
    
    // 工具方法
    hasRoute,
    createRouteLink,
    isCurrentPath,
    getParam,
    getQuery,
  };
}

/**
 * 微应用路由链接组件的属性类型
 */
export interface MicroAppLinkProps {
  to: string;
  query?: Record<string, string>;
  replace?: boolean;
  class?: string;
  activeClass?: string;
}

/**
 * 创建微应用路由链接的点击处理器
 * @param props 链接属性
 */
export function createMicroAppLinkHandler(props: MicroAppLinkProps) {
  const { push, replace, isCurrentPath } = useMicroAppRouter();
  
  const handleClick = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
    
    if (props.replace) {
      replace(props.to, props.query);
    } else {
      push(props.to, props.query);
    }
  };

  const isActive = computed(() => isCurrentPath(props.to));

  return {
    handleClick,
    isActive,
  };
}
