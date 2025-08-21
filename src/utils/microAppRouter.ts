import { ref, computed } from 'vue';
import type { Router } from 'vue-router';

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
 * 简化版本，主要用于状态管理和与Vue Router的集成
 */
export class MicroAppRouter {
  private router: Router | null = null;
  private state = ref<MicroAppRouteState>({
    currentPath: '/',
    params: {},
    query: {},
    history: [],
  });

  constructor() {
    // 构造函数简化，不再初始化路由映射
  }

  /**
   * 设置Vue Router实例
   */
  setRouter(router: Router) {
    this.router = router;
  }



  /**
   * 使用Vue Router进行导航
   */
  private navigateWithRouter(path: string, query: Record<string, string> = {}) {
    if (!this.router) {
      console.warn('⚠️ Vue Router实例未设置');
      return;
    }

    this.router.push({ path, query });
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

    // 使用Vue Router进行导航
    this.navigateWithRouter(path, query);

    // 更新状态
    this.updateState(path, query);
  }

  /**
   * 替换当前路径
   */
  replace(path: string, query: Record<string, string> = {}) {
    console.log(`🔄 微应用路由替换: ${this.state.value.currentPath} -> ${path}`);

    // 使用Vue Router进行替换
    if (this.router) {
      this.router.replace({ path, query });
    }

    // 更新状态（不添加到历史记录）
    this.updateState(path, query);
  }

  /**
   * 更新路由状态
   */
  private updateState(path: string, query: Record<string, string> = {}) {
    const [pathname, search] = path.split('?');
    const searchParams = new URLSearchParams(search);
    const mergedQuery = { ...query };

    searchParams.forEach((value, key) => {
      mergedQuery[key] = value;
    });

    this.state.value = {
      ...this.state.value,
      currentPath: pathname,
      query: mergedQuery,
    };
    console.log('📊 微应用路由状态:', this.state.value);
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
   * 检查路由是否存在（简化版本）
   */
  hasRoute(path: string): boolean {
    if (!this.router) return false;

    // 简单检查，实际应用中可以根据需要扩展
    return true;
  }
}

/**
 * 全局微应用路由管理器实例
 */
export const microAppRouter = new MicroAppRouter();
