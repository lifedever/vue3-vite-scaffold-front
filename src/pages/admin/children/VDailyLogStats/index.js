export default [
  {
    path: '/admin/daily/statistics',
    name: 'AdminVDailyLogStats',
    meta: {
      title: '汇总统计',
      menu: 'AdminVDailyLogStats',
    },
    component: () => import('./Index.vue'),
  }
]