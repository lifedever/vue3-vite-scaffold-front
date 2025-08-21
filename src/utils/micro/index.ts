/**
 * 微前端工具集入口
 * 提供微前端应用的参数管理、路由控制、状态管理等工具
 */

// 参数管理工具
export { default as microAppParams, microAppParamsManager, setAuthInfo, getAuthInfo } from './params';

// 路由管理工具
export * from './router';

// 状态管理工具
export { default as microAppState } from './state';

// 路由助手工具
export * from './helper';

// 分模块导出，便于按需导入
export * as MicroParams from './params';
export * as MicroRouter from './router';
export * as MicroState from './state';
export * as MicroHelper from './helper';