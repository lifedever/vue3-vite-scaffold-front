export default [
  {
    name: 'Version',
    path: '/version',
    meta: {
      anonymous: true, // 版本信息页面允许匿名访问
      title: '版本信息'
    },
    component: () => import('./Version.vue')
  },
]; 