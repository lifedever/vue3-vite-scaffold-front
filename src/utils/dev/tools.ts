// 开发工具集
import { getConfig } from '@/config';
import routes from '@/router/routes.ts';

// 日志工具
export class Logger {
  private static isDev = getConfig<boolean>('development.debug');

  static log(message: string, ...args: any[]) {
    if (Logger.isDev) {
      console.log(`[LOG] ${message}`, ...args);
    }
  }

  static warn(message: string, ...args: any[]) {
    if (Logger.isDev) {
      console.warn(`[WARN] ${message}`, ...args);
    }
  }

  static error(message: string, ...args: any[]) {
    console.error(`[ERROR] ${message}`, ...args);
  }

  static info(message: string, ...args: any[]) {
    if (Logger.isDev) {
      console.info(`[INFO] ${message}`, ...args);
    }
  }

  static debug(message: string, ...args: any[]) {
    if (Logger.isDev) {
      console.debug(`[DEBUG] ${message}`, ...args);
    }
  }

  static group(label: string, callback: () => void) {
    if (Logger.isDev) {
      console.group(label);
      callback();
      console.groupEnd();
    }
  }

  static table(data: any) {
    if (Logger.isDev) {
      console.table(data);
    }
  }

  static time(label: string) {
    if (Logger.isDev) {
      console.time(label);
    }
  }

  static timeEnd(label: string) {
    if (Logger.isDev) {
      console.timeEnd(label);
    }
  }
}

// 性能监控工具
export class PerformanceMonitor {
  private static marks: Map<string, number> = new Map();
  private static enabled = getConfig<boolean>('development.performance');

  static mark(name: string) {
    if (PerformanceMonitor.enabled) {
      PerformanceMonitor.marks.set(name, performance.now());
    }
  }

  static measure(name: string, startMark: string) {
    if (PerformanceMonitor.enabled) {
      const startTime = PerformanceMonitor.marks.get(startMark);
      if (startTime) {
        const duration = performance.now() - startTime;
        Logger.info(`Performance [${name}]: ${duration.toFixed(2)}ms`);
        return duration;
      }
    }
    return 0;
  }

  static measureComponent(componentName: string) {
    return {
      start: () => PerformanceMonitor.mark(`${componentName}-start`),
      end: () => PerformanceMonitor.measure(componentName, `${componentName}-start`)
    };
  }

  static measureRoute(routeName: string) {
    return {
      start: () => PerformanceMonitor.mark(`route-${routeName}-start`),
      end: () => PerformanceMonitor.measure(`Route ${routeName}`, `route-${routeName}-start`)
    };
  }

  static getMemoryUsage() {
    if (PerformanceMonitor.enabled && 'memory' in performance) {
      return (performance as any).memory;
    }
    return null;
  }
}

// 错误处理工具
export class ErrorHandler {
  private static errorCallbacks: Array<(error: Error) => void> = [];

  static onError(callback: (error: Error) => void) {
    ErrorHandler.errorCallbacks.push(callback);
  }

  static handleError(error: Error, context?: string) {
    Logger.error(`Error in ${context || 'Unknown'}:`, error);
    
    ErrorHandler.errorCallbacks.forEach(callback => {
      try {
        callback(error);
      } catch (callbackError) {
        Logger.error('Error in error callback:', callbackError);
      }
    });

    // 在生产环境中可以发送错误到监控服务
    if (getConfig<boolean>('production.errorTracking')) {
      ErrorHandler.reportError(error, context);
    }
  }

  private static reportError(error: Error, context?: string) {
    // 这里可以集成错误监控服务，如 Sentry
    Logger.info('Reporting error to monitoring service:', { error, context });
  }

  static wrapAsync<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    context?: string
  ): T {
    return (async (...args: any[]) => {
      try {
        return await fn(...args);
      } catch (error) {
        ErrorHandler.handleError(error as Error, context);
        throw error;
      }
    }) as T;
  }
}

// 开发助手工具
export class DevHelper {
  // 生成组件模板
  static generateComponentTemplate(componentName: string): string {
    return `<script setup lang="ts">
// ${componentName} 组件
</script>

<template>
  <div class="${componentName.toLowerCase()}">
    <!-- ${componentName} 内容 -->
  </div>
</template>

<style scoped lang="less">
.${componentName.toLowerCase()} {
  // ${componentName} 样式
}
</style>`;
  }

  // 生成页面模板
  static generatePageTemplate(pageName: string): string {
    return `<script setup lang="ts">
  import BaseLayout from '@/components/Layout/BaseLayout.vue';

  // ${pageName} 页面逻辑
</script>

<template>
  <base-layout>
    <template v-slot:mainHead>
      <div style="font-size: 16px">
        <span>${pageName}</span>
      </div>
    </template>
    
    <div class="${pageName.toLowerCase()}-page">
      <!-- ${pageName} 页面内容 -->
    </div>
  </base-layout>
</template>

<style scoped lang="less">
.${pageName.toLowerCase()}-page {
  padding: 20px;
  
  // ${pageName} 页面样式
}
</style>`;
  }

  // 生成API接口模板
  static generateAPITemplate(resourceName: string): string {
    return `import { request } from '@/core/request';

// ${resourceName} API接口
export const ${resourceName}API = {
  // 获取${resourceName}列表
  list: (params?: any) => request.get('/${resourceName}', { params }),
  
  // 获取${resourceName}详情
  get: (id: string | number) => request.get(\`/${resourceName}/\${id}\`),
  
  // 创建${resourceName}
  create: (data: any) => request.post('/${resourceName}', data),
  
  // 更新${resourceName}
  update: (id: string | number, data: any) => request.put(\`/${resourceName}/\${id}\`, data),
  
  // 删除${resourceName}
  delete: (id: string | number) => request.delete(\`/${resourceName}/\${id}\`)
};`;
  }

  // 检查环境
  static checkEnvironment() {
    const env = import.meta.env.MODE;
    const isDev = env === 'development';
    const isProd = env === 'production';
    
    Logger.group('Environment Check', () => {
      Logger.info('Mode:', env);
      Logger.info('Development:', isDev);
      Logger.info('Production:', isProd);
      Logger.info('Base URL:', import.meta.env.BASE_URL);
      Logger.info('Vite Version:', import.meta.env.VITE_VERSION || 'Unknown');
    });

    return { env, isDev, isProd };
  }

  // 检查浏览器兼容性
  static checkBrowserCompatibility() {
    const features = {
      es6: typeof Symbol !== 'undefined',
      es2017: typeof Object.values !== 'undefined',
      es2018: typeof Object.fromEntries !== 'undefined',
      webComponents: 'customElements' in window,
      modules: 'noModule' in HTMLScriptElement.prototype,
      fetch: 'fetch' in window,
      localStorage: 'localStorage' in window,
      sessionStorage: 'sessionStorage' in window
    };

    Logger.group('Browser Compatibility', () => {
      Object.entries(features).forEach(([feature, supported]) => {
        Logger.info(`${feature}:`, supported ? '✅' : '❌');
      });
    });

    return features;
  }

  // 显示应用信息
  static showAppInfo() {
    const appName = getConfig<string>('app.name');
    const appVersion = getConfig<string>('app.version');
    const appDescription = getConfig<string>('app.description');

    Logger.group('Application Info', () => {
      Logger.info('Name:', appName);
      Logger.info('Version:', appVersion);
      Logger.info('Description:', appDescription);
      Logger.info('Build Time:', new Date().toISOString());
      Logger.info('All Routes:', routes);
    });
  }
}

// 调试工具
export class Debugger {
  private static breakpoints: Set<string> = new Set();

  static addBreakpoint(name: string) {
    Debugger.breakpoints.add(name);
  }

  static removeBreakpoint(name: string) {
    Debugger.breakpoints.delete(name);
  }

  static checkpoint(name: string, data?: any) {
    if (Debugger.breakpoints.has(name)) {
      Logger.warn(`Checkpoint: ${name}`, data);
      debugger; // 触发断点
    }
  }

  static trace(message: string, ...args: any[]) {
    if (getConfig<boolean>('development.debug')) {
      console.trace(message, ...args);
    }
  }

  static inspect(obj: any, label?: string) {
    if (getConfig<boolean>('development.debug')) {
      Logger.group(label || 'Object Inspection', () => {
        Logger.table(obj);
      });
    }
  }
}

// 初始化开发工具
export const initDevTools = () => {
  if (getConfig<boolean>('development.debug')) {
    DevHelper.checkEnvironment();
    DevHelper.checkBrowserCompatibility();
    DevHelper.showAppInfo();

    // 全局错误处理
    window.addEventListener('error', (event) => {
      ErrorHandler.handleError(event.error, 'Global Error');
    });

    window.addEventListener('unhandledrejection', (event) => {
      ErrorHandler.handleError(new Error(event.reason), 'Unhandled Promise Rejection');
    });

    // 添加到全局对象，方便调试
    (window as any).__DEV_TOOLS__ = {
      Logger,
      PerformanceMonitor,
      ErrorHandler,
      DevHelper,
      Debugger
    };

    Logger.info('Development tools initialized');
  }
};

export default {
  Logger,
  PerformanceMonitor,
  ErrorHandler,
  DevHelper,
  Debugger,
  initDevTools
};
