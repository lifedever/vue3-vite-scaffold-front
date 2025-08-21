import { Component, ComponentPublicInstance } from 'vue';
import { DialogProps } from 'element-plus';

export interface ModalOptions extends Partial<DialogProps> {
  // 可以在这里添加额外的自定义属性
  // 例如：customProperty?: string;
}

export interface ModalView<T = Record<string, any>> {
  modal?: ModalOptions;
  component: Component | (() => Promise<Component>);
  props?: T;
  ok?: (comRef?: ComponentPublicInstance) => void | Promise<void>;
  cancel?: () => void | Promise<void>;
  visible?: boolean;
  footer?: boolean;
}
