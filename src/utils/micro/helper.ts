import type { Router, RouteLocationNormalizedLoaded } from 'vue-router';
import { useMicroAppStore } from '@/store/modules/microApp.ts';
import type { MenuItem } from '@/config/micro/menu';

/**
 * 微应用路由助手类
 * 提供通用的微应用路由处理功能，不依赖具体的路径
 */
export class MicroAppRouteHelper {
  private router: Router;
  private currentRoute: RouteLocationNormalizedLoaded;

  constructor(router: Router, currentRoute: RouteLocationNormalizedLoaded) {
    this.router = router;
    this.currentRoute = currentRoute;
  }

  /**
   * 检测当前路由是否为微应用框架页面
   * 通过检查路由的meta信息来判断
   */
  isMicroAppFramePage(): boolean {
    return this.currentRoute.meta?.isMicroAppFrame === true;
  }

  /**
   * 获取当前微应用的根路径
   * 例如：/micro-app/demo/auto-routes -> /micro-app
   */
  getMicroAppRootPath(): string | null {
    const path = this.currentRoute.path;

    // 查找所有路由，找到包含当前路径的微应用框架路由
    const routes = this.router.getRoutes();

    for (const route of routes) {
      if (route.meta?.isMicroAppFrame && path.startsWith(route.path)) {
        return route.path;
      }
    }

    return null;
  }

  /**
   * 检查当前路径是否为微应用根路径（没有子路径）
   */
  isAtMicroAppRoot(): boolean {
    const rootPath = this.getMicroAppRootPath();
    console.log(
      `🔍 检查是否为微应用根路径: 当前路径=${this.currentRoute.path}, 根路径=${rootPath}`
    );

    if (!rootPath) {
      console.log('❌ 未找到微应用根路径');
      return false;
    }

    const isRoot = this.currentRoute.path === rootPath;
    console.log(`📍 是否为根路径: ${isRoot}`);
    return isRoot;
  }

  /**
   * 查找第一个可访问的菜单项
   * @param menuData 必须传入菜单数据，不再支持全局菜单回退
   */
  findFirstAccessibleMenu(menuData: MenuItem[]): MenuItem | null {
    const menus = menuData;

    const searchInMenus = (menus: MenuItem[]): MenuItem | null => {
      for (const menu of menus) {
        // 检查菜单是否可访问
        if (!menu.meta?.hidden && menu.meta?.isMicroApp) {
          // 如果有子菜单，递归查找
          if (menu.children && menu.children.length > 0) {
            const firstChild = searchInMenus(menu.children);
            if (firstChild) return firstChild;
          }

          // 如果菜单本身有URL，返回该菜单
          if (menu.url) {
            return menu;
          }
        }
      }
      return null;
    };

    return searchInMenus(menus);
  }

  /**
   * 自动跳转到第一个菜单项
   * @param menuData 必须传入菜单数据，不再支持全局菜单回退
   */
  async redirectToFirstMenu(menuData: MenuItem[]): Promise<boolean> {
    try {
      console.log('📋 微应用菜单数据:', menuData);
      console.log('🎯 使用传入的菜单数据');

      // 查找第一个可访问的菜单项
      const firstMenu = this.findFirstAccessibleMenu(menuData);

      if (firstMenu) {
        console.log(
          `🎯 自动跳转到第一个菜单: ${firstMenu.title} (${firstMenu.url})`
        );

        const rootPath = this.getMicroAppRootPath();
        if (!rootPath) {
          console.error('❌ 无法获取微应用根路径');
          return false;
        }

        // 设置微应用实例到 store
        const microAppStore = useMicroAppStore();
        microAppStore.setCurrentInstance(firstMenu);

        if (firstMenu.url?.startsWith('/')) {
          // 绝对路径微应用，直接跳转
          console.log(`🔗 跳转到绝对路径: ${firstMenu.url}`);
          await this.router.replace(firstMenu.url);
        } else {
          // 外部URL，跳转到微应用页面并设置参数
          const targetPath = `${rootPath}?app=${firstMenu.id}`;
          console.log(`🌐 跳转到外部微应用: ${targetPath}`);
          await this.router.replace(targetPath);
        }

        return true;
      } else {
        console.warn('⚠️ 未找到可访问的菜单项');
        return false;
      }
    } catch (error) {
      console.error('❌ 自动跳转失败:', error);
      return false;
    }
  }

  /**
   * 根据路径查找对应的菜单项
   * @param path 路径
   * @param menuData 必须传入菜单数据，不再支持全局菜单回退
   */
  findMenuByPath(path: string, menuData: MenuItem[]): MenuItem | null {
    const menus = menuData;
    const rootPath = this.getMicroAppRootPath();

    if (!rootPath) return null;

    const searchInMenus = (menus: MenuItem[]): MenuItem | null => {
      for (const menu of menus) {
        // 检查当前菜单的URL是否匹配（支持绝对路径）
        if (menu.url && menu.url.startsWith('/') && path.startsWith(menu.url)) {
          return menu;
        }

        // 递归搜索子菜单
        if (menu.children && menu.children.length > 0) {
          const found = searchInMenus(menu.children);
          if (found) return found;
        }
      }
      return null;
    };

    return searchInMenus(menus);
  }

  /**
   * 检查路径是否属于当前微应用
   */
  isPathInCurrentMicroApp(path: string): boolean {
    const rootPath = this.getMicroAppRootPath();
    return rootPath ? path.startsWith(rootPath) : false;
  }
}

/**
 * 创建微应用路由助手实例
 */
export function createMicroAppRouteHelper(
  router: Router,
  currentRoute: RouteLocationNormalizedLoaded
): MicroAppRouteHelper {
  return new MicroAppRouteHelper(router, currentRoute);
}

/**
 * 通用的微应用自动跳转逻辑
 * 可以在任何微应用框架页面中使用
 * @param router 路由实例
 * @param currentRoute 当前路由
 * @param menuData 必须传入菜单数据，不再支持全局菜单回退
 */
export async function handleMicroAppAutoRedirect(
  router: Router,
  currentRoute: RouteLocationNormalizedLoaded,
  menuData: MenuItem[]
): Promise<boolean> {
  console.log('🚀 开始处理微应用自动跳转逻辑');
  console.log(`📍 当前路由: ${currentRoute.path}`);
  console.log(`🏷️ 路由meta:`, currentRoute.meta);

  if (!menuData || menuData.length === 0) {
    console.error('❌ 未提供菜单数据，无法进行自动跳转');
    return false;
  }

  const helper = createMicroAppRouteHelper(router, currentRoute);

  // 只有在微应用根路径时才自动跳转
  if (helper.isAtMicroAppRoot()) {
    console.log('✅ 确认为微应用根路径，开始自动跳转');
    return await helper.redirectToFirstMenu(menuData);
  } else {
    console.log('❌ 不是微应用根路径，跳过自动跳转');
  }

  return false;
}
