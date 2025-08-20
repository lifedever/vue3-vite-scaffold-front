import { ElMessageBox } from 'element-plus';

const useConfirm = () => {
  return {
    info: (content, title = '提醒') => {
      ElMessageBox.confirm(content, title, {
        type: 'info',
        confirmButtonText: '确认',
        showCancelButton: false,
      });
    },
    confirm: (content, title = '操作确认', type = 'warning') => {
      return new Promise(resolve => {
        ElMessageBox.confirm(content, title, {
          type: type,
          confirmButtonText: '确认',
          cancelButtonText: '再想想',
        })
          .then(resolve)
          .catch(() => {});
      });
    },
    deleteConfirm: (content = '确认要删除当前数据吗？') => {
      return useConfirm().confirm(content);
    },
  };
};

export { useConfirm };
