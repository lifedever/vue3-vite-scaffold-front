import type { MenuItem } from './types.ts';

// 菜单工具函数
export class MenuUtils {
  // 根据ID查找菜单项
  static findMenuById(menus: MenuItem[], id: string): MenuItem | undefined {
    return menus.find(menu => menu.id === id);
  }
  // 扁平化菜单结构
  static flattenMenus(menus: MenuItem[]): MenuItem[] {
    const result: MenuItem[] = [];
    
    const flatten = (items: MenuItem[]) => {
      items.forEach(item => {
        result.push(item);
        if (item.children) {
          flatten(item.children);
        }
      });
    };
    
    flatten(menus);
    return result;
  }

  // 构建菜单树
  static buildMenuTree(menus: MenuItem[]): MenuItem[] {
    const menuMap = new Map<string, MenuItem>();
    const rootMenus: MenuItem[] = [];

    // 创建菜单映射
    menus.forEach(menu => {
      menuMap.set(menu.id, { ...menu, children: [] });
    });

    // 构建树结构
    menus.forEach(menu => {
      const menuItem = menuMap.get(menu.id)!;
      const parentId = this.getParentId(menu.path || '');
      
      if (parentId && menuMap.has(parentId)) {
        const parent = menuMap.get(parentId)!;
        if (!parent.children) parent.children = [];
        parent.children.push(menuItem);
      } else {
        rootMenus.push(menuItem);
      }
    });

    return rootMenus;
  }

  // 从路径获取父级ID
  private static getParentId(path: string): string | null {
    const segments = path.split('/').filter(Boolean);
    if (segments.length <= 1) return null;
    return segments.slice(0, -1).join('_');
  }

  // 验证菜单配置
  static validateMenu(menu: MenuItem): boolean {
    if (!menu.id || !menu.title) {
      console.warn('菜单配置无效：缺少id或title', menu);
      return false;
    }

    if (menu.meta?.isMicroApp && !menu.url) {
      console.warn('微应用菜单缺少url配置', menu);
      return false;
    }

    return true;
  }

  // 生成菜单唯一键
  static generateMenuKey(menu: MenuItem, parentKey?: string): string {
    return parentKey ? `${parentKey}_${menu.id}` : menu.id;
  }

  // 检查菜单权限
  static checkMenuPermission(menu: MenuItem, userPermissions: string[]): boolean {
    if (!menu.meta?.requireAuth) return true;
    
    // 这里可以根据实际业务逻辑实现权限检查
    // 示例：检查用户是否有访问该菜单的权限
    const requiredPermission = `menu:${menu.id}`;
    return userPermissions.includes(requiredPermission) || userPermissions.includes('admin');
  }

  // 搜索菜单
  static searchMenus(menus: MenuItem[], keyword: string): MenuItem[] {
    const result: MenuItem[] = [];
    const lowerKeyword = keyword.toLowerCase();

    const search = (items: MenuItem[]) => {
      items.forEach(item => {
        if (
          item.title.toLowerCase().includes(lowerKeyword) ||
          item.meta?.description?.toLowerCase().includes(lowerKeyword)
        ) {
          result.push(item);
        }
        if (item.children) {
          search(item.children);
        }
      });
    };

    search(menus);
    return result;
  }

  // 获取菜单面包屑
  static getMenuBreadcrumb(menus: MenuItem[], menuId: string): MenuItem[] {
    const breadcrumb: MenuItem[] = [];

    const findBreadcrumb = (items: MenuItem[], targetId: string, path: MenuItem[]): boolean => {
      for (const item of items) {
        const currentPath = [...path, item];
        
        if (item.id === targetId) {
          breadcrumb.push(...currentPath);
          return true;
        }
        
        if (item.children && findBreadcrumb(item.children, targetId, currentPath)) {
          return true;
        }
      }
      return false;
    };

    findBreadcrumb(menus, menuId, []);
    return breadcrumb;
  }

  // 排序菜单（按标题字母顺序）
  static sortMenus(menus: MenuItem[]): MenuItem[] {
    return menus.sort((a, b) => {
      return a.title.localeCompare(b.title);
    });
  }
}

export default MenuUtils;
