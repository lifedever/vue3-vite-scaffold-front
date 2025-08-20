export default [
  {
    name: 'Login',
    path: '/login',
    meta: {
      anonymous: true,
    },
    component: () => import('@/pages/login/Login.vue')
  },
];
