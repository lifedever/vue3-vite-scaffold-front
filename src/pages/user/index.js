export default [
  {
    name: 'User',
    path: '/users',
    component: () => import('@/pages/user/Index.vue'),
    meta: {
      title: '用户管理',
      requireAuth: true,
      icon: 'fa-solid fa-users'
    }
  }
];
