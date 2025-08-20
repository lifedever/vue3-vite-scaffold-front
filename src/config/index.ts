// 全局配置管理
export interface AppConfig {
  // 应用基本信息
  app: {
    name: string;
    version: string;
    description: string;
    author: string;
    homepage: string;
  };
  
  // 微前端配置
  microApp: {
    // 是否启用微前端
    enabled: boolean;
    // 默认使用高级模式
    defaultAdvancedMode: boolean;
    // 子应用超时时间
    timeout: number;
    // 是否启用预加载
    preload: boolean;
  };

  // 路由配置
  router: {
    // 是否启用自动路由
    autoRoutes: boolean;
    // 路由前缀
    routePrefix: string;
    // 排除的目录
    excludeDirs: string[];
    // 是否启用路由守卫
    guards: boolean;
  };

  // 主题配置
  theme: {
    // 默认主题
    default: 'light' | 'dark';
    // 是否允许切换主题
    switchable: boolean;
    // 主色调
    primaryColor: string;
  };

  // 国际化配置
  i18n: {
    // 默认语言
    defaultLocale: string;
    // 支持的语言
    supportedLocales: string[];
    // 是否启用国际化
    enabled: boolean;
  };

  // 开发配置
  development: {
    // 是否显示调试信息
    debug: boolean;
    // 是否启用热重载
    hotReload: boolean;
    // 是否显示性能监控
    performance: boolean;
  };

  // 生产配置
  production: {
    // 是否启用错误监控
    errorTracking: boolean;
    // 是否启用性能监控
    performance: boolean;
    // 是否启用缓存
    cache: boolean;
  };
}

// 默认配置
const defaultConfig: AppConfig = {
  app: {
    name: 'Vue3 微前端框架',
    version: '1.0.0',
    description: '基于Vue3 + TypeScript + Vite + wujie的微前端框架脚手架',
    author: 'Vue3 Team',
    homepage: 'https://github.com/vue3-micro-frontend'
  },

  microApp: {
    enabled: true,
    defaultAdvancedMode: false,
    timeout: 30000,
    preload: true
  },

  router: {
    autoRoutes: true,
    routePrefix: '/pages',
    excludeDirs: ['login', 'server-error', 'version', 'micro'],
    guards: true
  },

  theme: {
    default: 'light',
    switchable: true,
    primaryColor: '#409EFF'
  },

  i18n: {
    defaultLocale: 'zh-CN',
    supportedLocales: ['zh-CN', 'en-US'],
    enabled: false
  },

  development: {
    debug: true,
    hotReload: true,
    performance: true
  },

  production: {
    errorTracking: true,
    performance: true,
    cache: true
  }
};

// 环境特定配置
const envConfig = {
  development: {
    microApp: {
      timeout: 10000
    },
    development: {
      debug: true
    }
  },
  production: {
    microApp: {
      timeout: 30000
    },
    development: {
      debug: false
    }
  }
};

// 配置管理类
export class ConfigManager {
  private static instance: ConfigManager;
  private config: AppConfig;

  private constructor() {
    this.config = this.mergeConfig();
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  // 合并配置
  private mergeConfig(): AppConfig {
    const env = import.meta.env.MODE || 'development';
    const currentEnvConfig = envConfig[env as keyof typeof envConfig] || {};
    
    return this.deepMerge(defaultConfig, currentEnvConfig);
  }

  // 深度合并对象
  private deepMerge(target: any, source: any): any {
    const result = { ...target };
    
    for (const key in source) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = this.deepMerge(target[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
    
    return result;
  }

  // 获取配置
  get<T = any>(path: string): T {
    const keys = path.split('.');
    let current = this.config;
    
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = (current as any)[key];
      } else {
        return undefined as T;
      }
    }
    
    return current as T;
  }

  // 设置配置
  set(path: string, value: any): void {
    const keys = path.split('.');
    let current = this.config as any;
    
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (!current[key] || typeof current[key] !== 'object') {
        current[key] = {};
      }
      current = current[key];
    }
    
    current[keys[keys.length - 1]] = value;
  }

  // 获取完整配置
  getAll(): AppConfig {
    return { ...this.config };
  }

  // 重置配置
  reset(): void {
    this.config = this.mergeConfig();
  }
}

// 导出单例实例
export const configManager = ConfigManager.getInstance();

// 便捷函数
export const getConfig = <T = any>(path: string): T => {
  return configManager.get<T>(path);
};

export const setConfig = (path: string, value: any): void => {
  configManager.set(path, value);
};

export const getAllConfig = (): AppConfig => {
  return configManager.getAll();
};

// 常用配置的快捷访问
export const appConfig = {
  get name() { return getConfig<string>('app.name'); },
  get version() { return getConfig<string>('app.version'); },
  get description() { return getConfig<string>('app.description'); }
};

export const microAppConfig = {
  get enabled() { return getConfig<boolean>('microApp.enabled'); },
  get defaultAdvancedMode() { return getConfig<boolean>('microApp.defaultAdvancedMode'); },
  get timeout() { return getConfig<number>('microApp.timeout'); },
  get preload() { return getConfig<boolean>('microApp.preload'); }
};

export const routerConfig = {
  get autoRoutes() { return getConfig<boolean>('router.autoRoutes'); },
  get routePrefix() { return getConfig<string>('router.routePrefix'); },
  get excludeDirs() { return getConfig<string[]>('router.excludeDirs'); },
  get guards() { return getConfig<boolean>('router.guards'); }
};

export const themeConfig = {
  get default() { return getConfig<'light' | 'dark'>('theme.default'); },
  get switchable() { return getConfig<boolean>('theme.switchable'); },
  get primaryColor() { return getConfig<string>('theme.primaryColor'); }
};

export default configManager;
