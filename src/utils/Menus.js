import { useUserStore } from '@/store/modules/user.js';

const Menus = [
  {
    index: 'AdminActivitySetting',
    title: '活动设置',
    icon: 'fa-regular fa-medal',
    children: [
      {
        index: 'AdminPrize',
        title: '抽奖奖品',
      },

    ],
  },
  {
    index: 'AdminLogs',
    title: '记录查询',
    icon: 'fa-regular fa-magnifying-glass-chart',
    children: [
      {
        index: 'AdminVDailyLogStats',
        title: '汇总统计',
      },
      {
        index: 'AdminScanLog',
        title: '扫码记录',
      },
      {
        index: 'AdminPrizeLog',
        title: '抽奖记录',
      },
      {
        index: 'AdminPrizeStatistics',
        title: '奖品统计',
      },
      {
        index: 'AdminOrders',
        title: '购买记录',
      },
      {
        index: 'AdminPrizeLogSyncTaskLog',
        title: '奖品同步记录',
      },
    ],
  },
  {
    index: 'AdminWeChatUser',
    title: '活动用户',
    icon: 'fa-regular fa-user',
    children: [
      {
        index: 'AdminWeChatUser',
        title: '用户列表',
      },
      {
        index: 'AdminWeChatUserStatistics',
        title: '用户统计',
      },
    ],
  },
  {
    index: 'AdminAudit',
    title: '审计管理',
    icon: 'fa-regular fa-balance-scale',
    children: [
      {
        index: 'AdminWeChatUserLog',
        title: '操作日志',
      },
      {
        index: 'AdminRequestApiLog',
        title: '接口日志',
      },
      {
        index: 'AdminWarnPushLog',
        title: '推送日志',
      },
      {
        index: 'AdminQyWeChatLog',
        title: '企微关注记录',
      },
    ],
  },
  {
    index: 'AdminOps',
    title: '系统管理',
    icon: 'fa-regular fa-cog',
    children: [
      {
        index: 'SystemUser',
        title: '账号管理',
      },
      {
        index: 'SystemOperationLog',
        title: '操作记录',
      },
      {
        index: 'SystemConfig',
        title: '配置信息',
      },
      {
        index: 'AdminSku',
        title: '商品设置',
      },
      {
        index: 'AdminOpsYouZan',
        title: '接口调试',
      },
    ],
  },
];

const Permission = {
  SyncPrizeLog: {
    label: '同步中奖记录',
    value: 'SyncPrizeLog',
  },
  PushZunXiang: {
    label: '推送尊享礼遇',
    value: 'PushZunXiang',
  },
  PrizeLogExport: {
    label: '导出抽奖记录',
    value: 'PrizeLogExport',
  },
  PrizeAddEdit: {
    label: '添加编辑奖品',
    value: 'PrizeAddEdit',
  },
};

const Role = {
  Admin: {
    label: '系统管理员',
    value: 'Admin',
    type: 'primary',
  },
  BusinessManager: {
    label: '客服主管',
    value: 'BusinessManager',
    type: 'success',
    permissions: [
      Permission.PrizeLogExport,
      Permission.PushZunXiang,
      Permission.SyncPrizeLog,
    ],
    menus: [
      'AdminLogs',
      'AdminPrizeLog',
      'AdminPrizeLogContact',
      'AdminOps',
      'SystemOperationLog',
    ],
  },
  Business: {
    label: '客服',
    value: 'Business',
    type: 'success',
    permissions: [
      Permission.PrizeLogExport,
      Permission.SyncPrizeLog,
    ],
    menus: ['AdminLogs', 'AdminPrizeLog', 'AdminPrizeLogContact'],
  },
  Audit: {
    label: '审计',
    value: 'Audit',
    type: 'warning',
  },
  Prize: {
    label: '奖品回收',
    value: 'Prize',
    type: 'warning',
    menus: ['AdminActivitySetting', 'AdminPrize'],
  },
  Operation: {
    label: '运营',
    value: 'Operation',
    type: 'primary',
    menus: [
      'AdminLogs',
      'AdminPrizeLog',
      'AdminPrizeLogContact',
      'AdminPrizeStatistics',
      'AdminPhysicalCardLog',
    ],
  },
};

const GetMenusByRole = () => {
  const userStore = useUserStore();
  const role = Role[userStore.roleGet];
  if (!role) {
    return
  }
  if (userStore.isAdminGet) {
    return Menus;
  }

  const result = [];
  Menus.forEach(menu => {
    if (role.menus.indexOf(menu.index) > -1) {
      const parentMenu = Object.assign({}, {}, menu);
      if (menu.children) {
        parentMenu.children = [];
        menu.children.forEach(subMenu => {
          if (role.menus.indexOf(subMenu.index) > -1) {
            parentMenu.children.push(Object.assign({}, {}, subMenu));
          }
        });
      }
      result.push(parentMenu);
    }
  });

  return result;
};

const CheckPermission = func => {
  const userStore = useUserStore();
  const role = Role[userStore.roleGet];
  return (
    userStore.isAdminGet ||
    !!role?.permissions?.find(o => o.value === func.value)
  );
};

export { Menus, Role, Permission, GetMenusByRole, CheckPermission };
