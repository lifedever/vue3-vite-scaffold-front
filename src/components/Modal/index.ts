import emitter from '@/utils/browser/emitter';
import { defineAsyncComponent, shallowRef, Component } from 'vue';
import { ModalView } from './types';

// 预处理组件
const preprocessComponent = (component: Component | (() => Promise<Component>)) => {
  if (typeof component === 'function') {
    return shallowRef(defineAsyncComponent(component as any));
  }
  return shallowRef(component);
};

export interface UseModalReturn {
  open: <T = Record<string, any>>(view: ModalView<T>) => void;
  update: (view: Partial<ModalView>) => void;
  close: () => void;
}

export const useModal = (): UseModalReturn => {
  const open = <T = Record<string, any>>(view: ModalView<T>): void => {
    try {
      // 预处理组件
      const processedView = {
        ...view,
        component: preprocessComponent(view.component),
        modal: {
          width: '500px',
          destroyOnClose: true,
          ...view.modal,
        },
      };

      emitter.emit('bus_openModal', processedView);
    } catch (error) {
      console.error('Failed to open modal:', error);
    }
  };

  const update = (view: Partial<ModalView>): void => {
    try {
      emitter.emit('bus_updateModal', view);
    } catch (error) {
      console.error('Failed to update modal:', error);
    }
  };

  const close = (): void => {
    try {
      emitter.emit('bus_closeModal');
    } catch (error) {
      console.error('Failed to close modal:', error);
    }
  };

  return {
    open,
    update,
    close,
  };
};

// 导出便捷方法
export const modal = useModal();

// 类型安全的模态框打开函数
export function openModal<T extends Record<string, any>>(
  view: ModalView<T>
): void {
  return modal.open(view);
}

// 导出类型
export * from './types';
