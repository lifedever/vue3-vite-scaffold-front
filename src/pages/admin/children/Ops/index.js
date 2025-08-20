export default [
  {
    name: 'AdminOpsConfig',
    path: 'admin/ops/config',
    meta: {
      title: '系统配置',
      admin: true,
    },
    component: () => import('./Config.vue'),
  },
  {
    name: 'AdminOpsYouZan',
    path: '/admin/ops/youzan',
    meta: {
      title: '接口调试',
      admin: true,
    },
    component: () => import('./YouZan.vue'),
  },
];