export default [
  {
    path: 'prize/log/sync/task/logs',
    name: 'AdminPrizeLogSyncTaskLog',
    meta: {
      title: '奖品同步记录',
      menu: 'AdminPrizeLogSyncTaskLog',
    },
    component: () => import('./Index.vue'),
  }
]