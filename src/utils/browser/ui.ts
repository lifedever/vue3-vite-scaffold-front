/**
 * UI 相关工具集
 * 合并了 KsConfirm.ts 和 ksMsg.ts 的功能
 */

import { ElMessage, ElMessageBox } from 'element-plus';

let loadingInstance: any = undefined;
const offset = 90;

/**
 * 消息提示工具
 */
export const useMessage = (msg: string | null = null) => {
  return {
    destroyLoading: () => {
      if (loadingInstance) {
        loadingInstance.close();
      }
    },
    loading: (text = '加载中...') => {
      // 使用ElMessage代替全屏loading，更轻量
      loadingInstance = ElMessage({
        offset,
        message: text,
        type: 'info',
        icon: 'Loading', // 使用loading图标
        duration: 0, // 不自动关闭
        showClose: false,
        customClass: 'ks-loading-message',
      });
    },
    success: (text?: string) => {
      ElMessage({
        offset,
        message: text || msg || '',
        type: 'success',
      });
    },
    warning: (text?: string) => {
      ElMessage({
        offset,
        message: text || msg || '',
        type: 'warning',
      });
    },
    error: (text?: string) => {
      ElMessage({
        offset,
        message: text || msg || '',
        type: 'error',
      });
    },
    info: (text?: string) => {
      ElMessage({
        offset,
        message: text || msg || '',
        type: 'info',
      });
    },
  };
};

/**
 * 确认对话框工具
 */
export const useMessageBox = () => {
  return {
    confirm: (content: string, title: string = '提示') => {
      return new Promise((resolve, reject) => {
        ElMessageBox.confirm(content, title, {
          type: 'warning',
          confirmButtonText: '确认',
          cancelButtonText: '再想想',
        })
          .then(resolve)
          .catch(reject);
      });
    },
    
    /**
     * 警告确认
     */
    confirmWarning: (content: string, title: string = '警告') => {
      return new Promise((resolve, reject) => {
        ElMessageBox.confirm(content, title, {
          type: 'warning',
          confirmButtonText: '确认',
          cancelButtonText: '取消',
        })
          .then(resolve)
          .catch(reject);
      });
    },

    /**
     * 删除确认
     */
    confirmDelete: (content: string = '确定要删除吗？此操作不可恢复', title: string = '删除确认') => {
      return new Promise((resolve, reject) => {
        ElMessageBox.confirm(content, title, {
          type: 'error',
          confirmButtonText: '删除',
          cancelButtonText: '取消',
          confirmButtonClass: 'el-button--danger',
        })
          .then(resolve)
          .catch(reject);
      });
    },

    /**
     * 输入框
     */
    prompt: (message: string, title: string = '输入', inputValue: string = '') => {
      return ElMessageBox.prompt(message, title, {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        inputValue,
      });
    },

    /**
     * 信息提示
     */
    alert: (message: string, title: string = '提示') => {
      return ElMessageBox.alert(message, title, {
        confirmButtonText: '确认',
      });
    }
  };
};

/**
 * 组合导出所有UI工具
 */
export const useUI = () => {
  return {
    ...useMessage(),
    ...useMessageBox()
  };
};

// 为了保持向后兼容，继续导出原有名称
export { useMessage as ksMsg, useMessageBox as KsConfirm };
