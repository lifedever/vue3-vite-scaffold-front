/**
 * 浏览器环境工具集入口
 * 提供DOM操作、UI交互、事件处理等浏览器相关工具
 */

// DOM 操作工具
export * from './dom';

// UI 交互工具
export * from './ui';

// 事件发射器
export { default as emitter } from './emitter';

// 分模块导出，便于按需导入
export * as DomUtils from './dom';
export * as UIUtils from './ui';
