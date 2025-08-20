export default [
  {
    path: 'system/operation/logs',
    name: 'SystemOperationLog',
    meta: {
      title: '操作记录',
      menu: 'SystemOperationLog',
    },
    component: () => import('./Index.vue'),
  }
]