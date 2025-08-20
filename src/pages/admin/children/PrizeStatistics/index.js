export default [
  {
    path: 'prize/statistics',
    name: 'AdminPrizeStatistics',
    meta: {
      title: '奖品统计',
      menu: 'AdminPrizeStatistics',
    },
    component: () => import('./Index.vue'),
  }
]