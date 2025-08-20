// 菜单项类型定义
export interface MenuItem {
  id: string;
  title: string;
  icon?: string; // FontAwesome图标类名，如 'fa-solid fa-home'
  path?: string;
  url?: string;
  children?: MenuItem[];
  meta?: {
    // 是否为微应用
    isMicroApp?: boolean;
    // 传递给子应用的参数
    params?: Record<string, any>;
    // 是否需要认证
    requireAuth?: boolean;
    // 菜单排序
    order?: number;
    // 是否隐藏
    hidden?: boolean;
    // 菜单描述
    description?: string;
  };
}

// 菜单配置类型
export interface MenuConfig {
  // 菜单列表
  items: MenuItem[];
  // 默认激活的菜单
  defaultActive?: string;
  // 菜单模式：vertical | horizontal
  mode?: 'vertical' | 'horizontal';
  // 是否折叠
  collapse?: boolean;
}

// 菜单事件类型
export interface MenuEvents {
  onMenuClick?: (menuItem: MenuItem) => void;
  onMenuChange?: (menuItem: MenuItem) => void;
  beforeMenuChange?: (menuItem: MenuItem) => boolean | Promise<boolean>;
}

// 类型定义文件，不需要默认导出
