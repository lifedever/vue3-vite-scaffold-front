export default [
  {
    name: 'ServerError',
    path: '/server-error',
    meta: {
      title: '服务器错误',
      anonymous: true, // 匿名页面，不需要登录验证
    },
    component: () => import('./ServerError.vue')
  },
]; 