export default [
  {
    name: 'Login',
    path: '/login',
    component: () => import('@/pages/login/Index.vue'),
    meta: {
      title: '用户登录',
      anonymous: true,
      requireAuth: false,
    },
  },
];
