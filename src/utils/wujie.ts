import WujieVue from 'wujie-vue3';
import { buildMicroAppUrl, getAppParams } from './microAppParams';

const { setupApp, preloadApp, startApp, destroyApp, bus } = WujieVue;

// 微应用配置
export interface MicroAppConfig {
  name: string;
  url: string;
  title: string;
  icon?: string;
}

// 预定义的微应用列表
export const microApps: MicroAppConfig[] = [
  {
    name: 'dashboard',
    url: 'https://www.baidu.com',
    title: '仪表盘',
    icon: 'el-icon-monitor'
  },
  {
    name: 'system',
    url: 'https://element-plus.org',
    title: '系统管理',
    icon: 'el-icon-setting'
  },
  {
    name: 'user',
    url: 'https://cn.vuejs.org',
    title: '用户管理',
    icon: 'el-icon-user'
  }
];

// 通用的应用配置
const commonConfig = {
  exec: true,
  fetch: (url: string, options: any) => window.fetch(url, { ...options, credentials: 'omit' }),
  degrade: false,
  sync: true,
  alive: true,
};

// 初始化所有微应用
export const initMicroApps = () => {
  microApps.forEach(app => {
    setupApp({
      name: app.name,
      url: app.url,
      ...commonConfig,
    });
  });
};

// 启动微应用
export const startMicroApp = async (appName: string, containerId: string, additionalParams?: Record<string, any>) => {
  const app = microApps.find(a => a.name === appName);
  if (!app) {
    throw new Error(`微应用 ${appName} 不存在`);
  }

  try {
    // 构建带参数的URL
    const urlWithParams = buildMicroAppUrl(app.url, appName, additionalParams);

    // 获取应用参数用于通信
    const appParams = getAppParams(appName);

    await startApp({
      name: app.name,
      url: urlWithParams,
      el: containerId,
      props: {
        // 通过props传递参数给子应用
        ...appParams,
        ...additionalParams
      },
      ...commonConfig,
    });

    // 通过事件总线发送参数
    bus.$emit(`${appName}-params`, {
      ...appParams,
      ...additionalParams
    });

  } catch (error) {
    console.error(`启动微应用 ${appName} 失败:`, error);
    throw error;
  }
};

// 销毁微应用
export const destroyMicroApp = (appName: string) => {
  try {
    destroyApp(appName);
  } catch (error) {
    console.warn(`销毁微应用 ${appName} 失败:`, error);
  }
};

// 预加载微应用
export const preloadMicroApp = (appName: string) => {
  const app = microApps.find(a => a.name === appName);
  if (!app) {
    console.warn(`微应用 ${appName} 不存在`);
    return;
  }

  try {
    preloadApp({
      name: app.name,
      url: app.url,
      ...commonConfig,
    });
  } catch (error) {
    console.warn(`预加载微应用 ${appName} 失败:`, error);
  }
};

export default {
  initMicroApps,
  startMicroApp,
  destroyMicroApp,
  preloadMicroApp,
  microApps,
};
