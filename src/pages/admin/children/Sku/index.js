export default [
  {
    name: 'AdminSku',
    meta: {
      menu: 'AdminSku',
      title: '商品设置',
      admin: true,
    },
    path: 'skus',
    component: () => import('@/pages/admin/children/Sku/Index.vue'),
  },
];
