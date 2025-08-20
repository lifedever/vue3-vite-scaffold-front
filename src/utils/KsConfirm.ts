import { ElMessageBox } from 'element-plus';

const useMessageBox = () => {
  return {
    confirm: (content, title) => {
      return new Promise((resolve, reject) => {
        ElMessageBox.confirm(content, title, {
          type: 'warning',
          confirmButtonText: '确认',
          cancelButtonText: '再想想',
        })
          .then(resolve)
          .catch(() => {});
      });
    },
  };
};

export { useMessageBox };
