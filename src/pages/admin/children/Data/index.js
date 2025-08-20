export default [
  {
    name: 'AdminData',
    path: 'data',
    meta: {
      menu: 'AdminData',
      title: '数据统计',
    },
    component: () => import('@/pages/admin/children/Data/Statistics.vue'),
  }
]