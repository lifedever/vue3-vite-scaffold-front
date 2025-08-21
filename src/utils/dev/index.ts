/**
 * 开发工具集入口
 * 提供开发环境下的调试工具、约定配置等
 */

// 开发工具
export * from './tools';

// 约定配置
export * from './conventions';

// 分模块导出，便于按需导入
export * as DevTools from './tools';
export * as Conventions from './conventions';
