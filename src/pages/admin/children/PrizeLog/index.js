export default [
  {
    path: 'prize/logs',
    name: 'AdminPrizeLog',
    meta: {
      title: '抽奖记录',
      menu: 'AdminPrizeLog',
    },
    component: () => import('./Index.vue'),
  }
]