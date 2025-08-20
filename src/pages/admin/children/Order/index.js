export default [
  {
    name: 'AdminOrders',
    path: 'orders',
    meta: {
      menu: 'AdminOrders',
      title: '购买记录',
      admin: true,
    },
    component: () => import('@/pages/admin/children/Order/Index.vue'),
  },
  {
    name: 'AdminOrderLottery',
    path: 'order/lotteries',
    meta: {
      menu: 'AdminOrderLottery',
      title: '获奖记录',
      admin: true,
    },
    component: () => import('@/pages/admin/children/Order/AdminOrderLottery.vue'),
  },
];
