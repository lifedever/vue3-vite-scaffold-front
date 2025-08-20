export default [
  {
    path: 'warn/push/logs',
    name: 'AdminWarnPushLog',
    meta: {
      title: '推送日志',
      menu: 'AdminWarnPushLog',
    },
    component: () => import('./Index.vue'),
  }
]