import emitter from '@/utils/emitter.js';

export const useLoading = () => {
  return {
    open: config => {
      console.log(config);
      // 预处理
      emitter.emit('bus_openLoading', config);
    },
    close: () => {
      emitter.emit('bus_closeLoading');
    },
  };
};
