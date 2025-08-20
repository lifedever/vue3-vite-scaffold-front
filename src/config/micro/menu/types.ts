/**
 * iframe配置接口（预留，目前无特殊配置需求）
 */
export interface IframeConfig {
  /** iframe的sandbox属性 */
  sandbox?: string;
  /** 是否允许全屏 */
  allowFullscreen?: boolean;
  /** 其他iframe属性 */
  [key: string]: any;
}

/**
 * 菜单项类型定义
 */
export interface MenuItem {
  /** 菜单唯一标识 */
  id: string;
  /** 菜单显示标题 */
  title: string;
  /** FontAwesome图标类名，如 'fa-solid fa-home' */
  icon?: string;
  /** 本地路由路径（用于本地页面） */
  path?: string;
  /** 微应用URL地址（用于微应用） */
  url?: string;
  /** 子菜单列表 */
  children?: MenuItem[];
  /** 菜单元数据配置 */
  meta?: {
    /** 是否为微应用 */
    isMicroApp?: boolean;
    /** iframe配置 */
    iframeConfig?: IframeConfig;
    /** 传递给子应用的参数 */
    params?: Record<string, any>;
    /** 是否需要认证 */
    requireAuth?: boolean;
    /** 菜单排序权重 */
    order?: number;
    /** 是否隐藏菜单 */
    hidden?: boolean;
    /** 菜单描述信息 */
    description?: string;
  };
}

/**
 * 菜单配置类型
 */
export interface MenuConfig {
  /** 菜单项列表 */
  items: MenuItem[];
  /** 默认激活的菜单ID */
  defaultActive?: string;
  /** 菜单显示模式 */
  mode?: 'vertical' | 'horizontal';
  /** 是否折叠菜单 */
  collapse?: boolean;
}

// 菜单事件类型
export interface MenuEvents {
  onMenuClick?: (menuItem: MenuItem) => void;
  onMenuChange?: (menuItem: MenuItem) => void;
  beforeMenuChange?: (menuItem: MenuItem) => boolean | Promise<boolean>;
}

// 类型定义文件，不需要默认导出
