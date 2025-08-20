export default [
  {
    path: 'request/api/logs',
    name: 'AdminRequestApiLog',
    meta: {
      title: '接口日志',
      menu: 'AdminRequestApiLog',
    },
    component: () => import('./Index.vue'),
  }
]