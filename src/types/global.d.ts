declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// 环境变量类型定义
interface ImportMetaEnv {
  readonly MODE: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_BASE_API: string;
  readonly VITE_APP_SERVER_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// 全局类型定义
declare global {
  interface Window {
    // 可以在这里添加全局的window属性类型
  }
}

// 通用接口定义
export interface ApiResponse<T = any> {
  status: number;
  message: string;
  data: T;
}

export interface PaginationData<T = any> {
  content: T[];
  totalElements: number;
  size: number;
  number: number;
  totalPages: number;
}

export interface TableConfig {
  stripe?: boolean;
  size?: 'large' | 'default' | 'small';
  showIndex?: boolean;
  emptyText?: string;
  data?: any[];
  rowKey?: string;
  loading?: boolean;
  pagination?: {
    total: number;
    pageSize: number;
    currentPage: number;
  };
}

export interface FormConfig {
  labelWidth?: string | number;
  labelPosition?: 'left' | 'right' | 'top';
  size?: 'large' | 'default' | 'small';
  disabled?: boolean;
  validateOnRuleChange?: boolean;
  hideRequiredAsterisk?: boolean;
}

export interface ModalConfig {
  title?: string;
  width?: string | number;
  fullscreen?: boolean;
  modal?: boolean;
  lockScroll?: boolean;
  closeOnClickModal?: boolean;
  closeOnPressEscape?: boolean;
  showClose?: boolean;
  center?: boolean;
}

export {};
