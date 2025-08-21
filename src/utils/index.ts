/**
 * 工具函数统一入口
 * 提供所有工具函数的导出，便于统一管理和使用
 */

// ========== 分类导出 ==========

// 通用工具（常用的数据处理、格式化等）
export * from './common';

// 浏览器环境工具（DOM操作、UI交互等）
export * from './browser';

// 应用相关工具（配置、认证、常量等）
export * from './app';

// 微前端工具（微应用管理、路由、状态等）
export * from './micro';

// 开发工具（调试、约定配置等）
export * from './dev';

// ========== 模块化导出 ==========

// 通用工具模块
export * as Common from './common';
export * as Browser from './browser';
export * as App from './app';
export * as Micro from './micro';
export * as Dev from './dev';

// ========== 向后兼容导出 ==========

// 为了保持向后兼容，重新导出一些常用函数
export { getAppName } from './app/config';
export { getQuery } from './common/object';
export { arrFormat } from './common/array';

// 事件发射器（保持原有导出方式）
export { default as emitter } from './browser/emitter';