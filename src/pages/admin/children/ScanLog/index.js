export default [
  {
    path: 'scan/logs',
    name: 'AdminScanLog',
    meta: {
      title: '扫码记录',
      menu: 'AdminScanLog',
    },
    component: () => import('./Index.vue'),
  }
]