export default [
  {
    path: 'prizes',
    name: 'AdminPrize',
    meta: {
      menu: 'AdminPrize',
      title: '抽奖奖品',
    },
    component: () => import('./Index.vue'),
  },
];
