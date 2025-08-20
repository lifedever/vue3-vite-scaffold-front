export default [
  {
    path: 'system/config',
    name: 'SystemConfig',
    meta: {
      title: '配置信息',
      menu: 'SystemConfig',
    },
    component: () => import('./Index.vue'),
  }
]