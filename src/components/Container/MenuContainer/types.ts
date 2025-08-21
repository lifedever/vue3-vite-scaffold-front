export interface MenuItem {
  /** 菜单项的唯一标识 */
  id: string | number;
  /** 菜单项显示文本 */
  label: string;
  /** 菜单项图标，支持 FontAwesome 图标类名 */
  icon?: string;
  /** 菜单项是否禁用 */
  disabled?: boolean;
  /** 菜单项是否隐藏 */
  hidden?: boolean;
  /** 子菜单项 */
  children?: MenuItem[];
  /** 自定义数据，可用于业务逻辑 */
  meta?: Record<string, any>;
  /** 菜单项类型：'item' | 'group' | 'divider' */
  type?: 'item' | 'group' | 'divider';
  /** 菜单项的路由路径或自定义点击处理 */
  path?: string;
  /** 菜单项的徽章数字 */
  badge?: number | string;
  /** 菜单项的徽章类型 */
  badgeType?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}

export interface MenuContainerProps {
  /** 菜单数据 */
  menuData?: MenuItem[];
  /** 左侧菜单宽度，默认 240px */
  menuWidth?: number | string;
  /** 是否可折叠菜单，默认 false */
  collapsible?: boolean;
  /** 菜单是否默认折叠，默认 false */
  defaultCollapsed?: boolean;
  /** 菜单模式：'vertical' | 'horizontal'，默认 'vertical' */
  mode?: 'vertical' | 'horizontal';
  /** 菜单主题：'light' | 'dark'，默认 'light' */
  theme?: 'light' | 'dark';
  /** 当前激活的菜单项 */
  activeKey?: string | number;
  /** 默认展开的子菜单 */
  defaultOpenKeys?: (string | number)[];
  /** 是否显示菜单头部，默认 true */
  showMenuHeader?: boolean;
  /** 菜单头部标题 */
  menuTitle?: string;
  /** 菜单头部图标 */
  menuIcon?: string;
  /** 右侧内容区域是否无内边距，默认 false */
  contentNoPadding?: boolean;
  /** 是否显示面包屑导航，默认 true */
  showBreadcrumb?: boolean;
  /** 自定义面包屑数据 */
  breadcrumbData?: BreadcrumbItem[];
  /** 是否加载中 */
  loading?: boolean;
  /** 容器类名 */
  className?: string;
  /** 菜单容器类名 */
  menuClassName?: string;
  /** 内容容器类名 */
  contentClassName?: string;
}

export interface BreadcrumbItem {
  /** 面包屑项文本 */
  label: string;
  /** 面包屑项路径 */
  path?: string;
  /** 面包屑项图标 */
  icon?: string;
}

export interface MenuContainerEmits {
  /** 菜单项点击事件 */
  menuClick: [item: MenuItem, key: string | number];
  /** 菜单折叠状态变化事件 */
  collapseChange: [collapsed: boolean];
  /** 子菜单展开/关闭事件 */
  openChange: [openKeys: (string | number)[]];
  /** 面包屑点击事件 */
  breadcrumbClick: [item: BreadcrumbItem];
}

export interface MenuContainerExpose {
  /** 设置当前激活的菜单项 */
  setActiveKey: (key: string | number) => void;
  /** 获取当前激活的菜单项 */
  getActiveKey: () => string | number | undefined;
  /** 折叠/展开菜单 */
  toggleCollapse: () => void;
  /** 设置菜单折叠状态 */
  setCollapsed: (collapsed: boolean) => void;
  /** 获取菜单折叠状态 */
  getCollapsed: () => boolean;
  /** 展开指定的子菜单 */
  openSubmenu: (keys: (string | number)[]) => void;
  /** 关闭指定的子菜单 */
  closeSubmenu: (keys: (string | number)[]) => void;
}
