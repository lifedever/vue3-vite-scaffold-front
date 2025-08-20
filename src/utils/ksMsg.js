import { ElMessage, ElLoading } from 'element-plus';

let loadingInstance = undefined;
const offset = 90

const useMessage = (msg = null) => {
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
        customClass: 'ks-loading-message'
      });
    },
    success: text => {
      ElMessage({
        offset,
        message: text || msg,
        type: 'success',
      });
    },
    warning: text => {
      ElMessage({
        offset,
        message: text || msg,
        type: 'warning',
      });
    },
    error: text => {
      ElMessage({
        offset,
        message: text || msg,
        type: 'error',
      });
    },
    info: text => {
      ElMessage({
        offset,
        message: text || msg,
        type: 'info',
      });
    },
  };
};

export { useMessage };
