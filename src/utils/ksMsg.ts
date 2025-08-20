import { ElMessage, ElLoading, type MessageInstance } from 'element-plus';

let loadingInstance: MessageInstance | undefined = undefined;
const offset = 90;

const useMessage = (msg: string | null = null) => {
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
        message: text || msg,
        type: 'success',
      });
    },
    warning: (text?: string) => {
      ElMessage({
        offset,
        message: text || msg,
        type: 'warning',
      });
    },
    error: (text?: string) => {
      ElMessage({
        offset,
        message: text || msg,
        type: 'error',
      });
    },
    info: (text?: string) => {
      ElMessage({
        offset,
        message: text || msg,
        type: 'info',
      });
    },
  };
};

export { useMessage };
