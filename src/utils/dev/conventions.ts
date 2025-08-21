// 约定大于配置工具集
import { routerConfig } from '@/config';

// 文件命名约定
export const FileConventions = {
  // 页面文件约定
  PAGE_FILE: 'Index.vue',
  // 布局文件约定
  LAYOUT_FILE: 'Layout.vue',
  // 组件文件约定
  COMPONENT_SUFFIX: '.vue',
  // 类型文件约定
  TYPE_SUFFIX: '.ts',
  // 样式文件约定
  STYLE_SUFFIX: '.less',
  
  // 检查是否为页面文件
  isPageFile: (filename: string): boolean => {
    return filename.endsWith(FileConventions.PAGE_FILE);
  },
  
  // 检查是否为布局文件
  isLayoutFile: (filename: string): boolean => {
    return filename.endsWith(FileConventions.LAYOUT_FILE);
  },
  
  // 检查是否为组件文件
  isComponentFile: (filename: string): boolean => {
    return filename.endsWith(FileConventions.COMPONENT_SUFFIX);
  }
};

// 目录结构约定
export const DirectoryConventions = {
  // 页面目录
  PAGES_DIR: 'src/pages',
  // 组件目录
  COMPONENTS_DIR: 'src/components',
  // 工具目录
  UTILS_DIR: 'src/utils',
  // 类型目录
  TYPES_DIR: 'src/types',
  // 样式目录
  STYLES_DIR: 'src/assets/less',
  // 菜单配置目录
  MENU_DIR: 'src/menu',
  // 配置目录
  CONFIG_DIR: 'src/config',
  
  // 获取相对路径
  getRelativePath: (fullPath: string, baseDir: string): string => {
    return fullPath.replace(baseDir + '/', '');
  },
  
  // 检查目录是否应该被排除
  isExcludedDir: (dirPath: string): boolean => {
    const excludeDirs = routerConfig.excludeDirs;
    return excludeDirs.some(exclude => dirPath.includes(exclude));
  }
};

// 路由约定
export const RouteConventions = {
  // 路由名称生成规则
  generateRouteName: (path: string): string => {
    return path
      .split('/')
      .filter(Boolean)
      .map(segment => segment.charAt(0).toUpperCase() + segment.slice(1))
      .join('_');
  },
  
  // 路由路径生成规则
  generateRoutePath: (filePath: string): string => {
    const cleanPath = filePath
      .replace('/src/pages/', '')
      .replace('/Index.vue', '');
    
    return cleanPath === '' ? '/' : `/${cleanPath}`;
  },
  
  // 路由标题生成规则
  generateRouteTitle: (path: string): string => {
    const segments = path.split('/').filter(Boolean);
    const lastSegment = segments[segments.length - 1];
    
    if (!lastSegment) return '首页';
    
    // 将驼峰命名转换为中文标题
    return lastSegment
      .replace(/([A-Z])/g, ' $1')
      .trim()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
};

// 组件约定
export const ComponentConventions = {
  // 组件名称生成规则
  generateComponentName: (filePath: string): string => {
    const fileName = filePath.split('/').pop()?.replace('.vue', '') || '';
    return fileName.charAt(0).toUpperCase() + fileName.slice(1);
  },
  
  // 组件导入路径生成规则
  generateImportPath: (filePath: string): string => {
    return filePath.replace('/src/', '@/');
  },
  
  // 检查组件是否为布局组件
  isLayoutComponent: (componentName: string): boolean => {
    return componentName.toLowerCase().includes('layout');
  }
};

// API约定
export const APIConventions = {
  // API端点生成规则
  generateEndpoint: (resource: string, action?: string): string => {
    const baseUrl = '/api';
    if (!action) return `${baseUrl}/${resource}`;
    return `${baseUrl}/${resource}/${action}`;
  },
  
  // HTTP方法约定
  HTTP_METHODS: {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE',
    PATCH: 'PATCH'
  } as const,
  
  // 根据操作类型获取HTTP方法
  getHttpMethod: (action: string): string => {
    const actionMap: Record<string, string> = {
      'list': 'GET',
      'get': 'GET',
      'create': 'POST',
      'update': 'PUT',
      'delete': 'DELETE',
      'patch': 'PATCH'
    };
    
    return actionMap[action.toLowerCase()] || 'GET';
  }
};

// 样式约定
export const StyleConventions = {
  // CSS类名生成规则
  generateClassName: (componentName: string, element?: string): string => {
    const baseName = componentName
      .replace(/([A-Z])/g, '-$1')
      .toLowerCase()
      .replace(/^-/, '');
    
    return element ? `${baseName}__${element}` : baseName;
  },
  
  // CSS变量命名约定
  generateCSSVariable: (name: string): string => {
    return `--${name.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
  },
  
  // 响应式断点约定
  BREAKPOINTS: {
    xs: '480px',
    sm: '768px',
    md: '992px',
    lg: '1200px',
    xl: '1920px'
  } as const
};

// 状态管理约定
export const StateConventions = {
  // Store模块命名约定
  generateStoreName: (moduleName: string): string => {
    return moduleName.toLowerCase().replace(/[^a-z0-9]/g, '');
  },
  
  // Action命名约定
  generateActionName: (action: string): string => {
    return action.charAt(0).toLowerCase() + action.slice(1);
  },
  
  // Mutation命名约定
  generateMutationName: (mutation: string): string => {
    return mutation.toUpperCase().replace(/[^A-Z0-9]/g, '_');
  }
};

// 测试约定
export const TestConventions = {
  // 测试文件命名约定
  generateTestFileName: (sourceFile: string): string => {
    return sourceFile.replace('.vue', '.test.ts').replace('.ts', '.test.ts');
  },
  
  // 测试描述生成约定
  generateTestDescription: (componentName: string, testType: string): string => {
    return `${componentName} - ${testType}`;
  },
  
  // 测试用例命名约定
  generateTestCaseName: (action: string): string => {
    return `should ${action}`;
  }
};

// 文档约定
export const DocumentationConventions = {
  // README文件约定
  README_FILE: 'README.md',
  
  // 文档标题生成约定
  generateDocTitle: (moduleName: string): string => {
    return moduleName
      .split(/[-_]/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  },
  
  // API文档生成约定
  generateAPIDoc: (endpoint: string, method: string): string => {
    return `## ${method.toUpperCase()} ${endpoint}\n\n描述：\n\n参数：\n\n响应：\n\n`;
  }
};

// 约定验证器
export class ConventionValidator {
  // 验证文件命名约定
  static validateFileName(fileName: string, expectedPattern: RegExp): boolean {
    return expectedPattern.test(fileName);
  }
  
  // 验证目录结构约定
  static validateDirectoryStructure(path: string, requiredDirs: string[]): boolean {
    return requiredDirs.every(dir => path.includes(dir));
  }
  
  // 验证组件命名约定
  static validateComponentName(name: string): boolean {
    // 组件名应该是PascalCase
    return /^[A-Z][a-zA-Z0-9]*$/.test(name);
  }
  
  // 验证路由命名约定
  static validateRouteName(name: string): boolean {
    // 路由名应该是PascalCase或用下划线分隔
    return /^[A-Z][a-zA-Z0-9_]*$/.test(name);
  }
}

// 导出所有约定
export default {
  FileConventions,
  DirectoryConventions,
  RouteConventions,
  ComponentConventions,
  APIConventions,
  StyleConventions,
  StateConventions,
  TestConventions,
  DocumentationConventions,
  ConventionValidator
};
