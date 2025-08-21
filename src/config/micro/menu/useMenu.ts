import { computed, readonly, ref, watch } from 'vue';
import type { MenuConfig, MenuItem } from './types.ts';
import { menuConfig } from './config.ts';
import MenuUtils from './utils.ts';
import { microAppStateManager } from '@/utils/microAppState.ts';

// 菜单状态管理
const activeMenuId = ref<string>('');
const menuHistory = ref<string[]>([]);
const userPermissions = ref<string[]>([]);
const menuItems = ref<MenuItem[]>([]);
const menuLoading = ref<boolean>(false);

// 加载菜单数据（已废弃，不再使用）
const loadMenus = async () => {
  console.warn('⚠️ loadMenus 已被废弃，所有菜单数据都通过 MicroAppPage 的 menus 属性传递');
  menuLoading.value = false;
};

// 初始化菜单状态
const initializeMenuState = (menus?: MenuItem[]) => {
  const targetMenus = menus || menuItems.value;
  
  // 尝试从状态管理器恢复上次的激活菜单
  const savedActiveApp = microAppStateManager.getActiveApp();
  if (savedActiveApp && MenuUtils.findMenuById(targetMenus, savedActiveApp)) {
    activeMenuId.value = savedActiveApp;
  } else {
    // 使用默认菜单
    const firstMicroApp = targetMenus.find(item => item.meta?.isMicroApp);
    activeMenuId.value = firstMicroApp?.id || menuConfig.defaultActive || '';
  }
};

// 菜单组合式函数
export function useMenu(config?: Partial<MenuConfig> & { menus?: MenuItem[] }) {
  const currentConfig = { ...menuConfig, ...config };
  
  // 如果外部传入了 menus，使用外部菜单数据
  const externalMenus = config?.menus;
  const effectiveMenus = computed(() => {
    return externalMenus || [];
  });

  // 不再自动加载全局菜单，完全依赖外部传入的菜单数据
  console.log('🎯 useMenu: 使用外部传入的菜单数据，菜单数量:', externalMenus?.length || 0);
  
  // 如果有外部菜单，直接初始化菜单状态
  if (externalMenus) {
    initializeMenuState(externalMenus);
  }

  // 当前激活的菜单
  const activeMenu = computed(() => {
    return MenuUtils.findMenuById(effectiveMenus.value, activeMenuId.value);
  });

  // 过滤后的菜单列表
  const filteredMenus = computed(() => {
    return effectiveMenus.value.filter(menu => {
      // 权限检查
      if (!MenuUtils.checkMenuPermission(menu, userPermissions.value)) {
        return false;
      }
      // 隐藏检查
      return !menu.meta?.hidden;
    });
  });

  // 菜单面包屑
  const breadcrumb = computed(() => {
    if (!activeMenuId.value) return [];
    return MenuUtils.getMenuBreadcrumb(effectiveMenus.value, activeMenuId.value);
  });

  // 设置激活菜单
  const setActiveMenu = (menuId: string) => {
    const menu = MenuUtils.findMenuById(effectiveMenus.value, menuId);
    if (!menu) {
      console.warn(`菜单 ${menuId} 不存在`);
      return false;
    }

    // 权限检查
    if (!MenuUtils.checkMenuPermission(menu, userPermissions.value)) {
      console.warn(`没有权限访问菜单 ${menuId}`);
      return false;
    }

    activeMenuId.value = menuId;

    // 保存到状态管理器
    microAppStateManager.setActiveApp(menuId);

    // 记录访问历史
    if (!menuHistory.value.includes(menuId)) {
      menuHistory.value.push(menuId);
      // 限制历史记录数量
      if (menuHistory.value.length > 10) {
        menuHistory.value.shift();
      }
    }

    return true;
  };

  // 获取菜单参数
  const getMenuParams = (menuId?: string) => {
    const menu = MenuUtils.findMenuById(
      effectiveMenus.value,
      menuId || activeMenuId.value
    );
    return menu?.meta?.params || {};
  };

  // 检查是否为微应用
  const isMicroApp = (menuId?: string) => {
    const menu = MenuUtils.findMenuById(
      effectiveMenus.value,
      menuId || activeMenuId.value
    );
    return menu?.meta?.isMicroApp || false;
  };

  // 搜索菜单
  const searchMenus = (keyword: string) => {
    return MenuUtils.searchMenus(effectiveMenus.value, keyword);
  };

  // 设置用户权限
  const setUserPermissions = (permissions: string[]) => {
    userPermissions.value = permissions;
  };

  // 获取菜单历史
  const getMenuHistory = () => {
    return menuHistory.value.slice();
  };

  // 清除菜单历史
  const clearMenuHistory = () => {
    menuHistory.value = [];
  };

  // 监听菜单变化
  watch(activeMenuId, (newMenuId, oldMenuId) => {
    console.log(`菜单切换: ${oldMenuId} -> ${newMenuId}`);
  });

  return {
    // 状态
    activeMenuId: readonly(activeMenuId),
    activeMenu,
    filteredMenus,
    breadcrumb,
    menuHistory: readonly(menuHistory),
    menuLoading: readonly(menuLoading),
    menuItems: readonly(effectiveMenus), // 返回有效的菜单项

    // 方法
    setActiveMenu,
    getMenuParams,
    isMicroApp,
    searchMenus,
    setUserPermissions,
    getMenuHistory,
    clearMenuHistory,
    loadMenus, // 暴露加载方法

    // 配置
    config: currentConfig,
  };
}

export default useMenu;
