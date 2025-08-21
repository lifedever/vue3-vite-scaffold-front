import type { MenuConfig } from './types.ts';

/**
 * 菜单基础配置
 * 提供默认的菜单配置选项
 */
export const menuConfig: MenuConfig = {
  items: [], // 不再使用，菜单数据通过 props 传递
  defaultActive: '', // 默认激活的菜单ID
  mode: 'vertical',
  collapse: false,
};