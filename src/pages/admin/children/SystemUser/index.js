export default [
  {
    name: 'SystemUser',
    path: 'users',
    meta: {
      menu: 'SystemUser',
      title: '账号管理',
      admin: true,
    },
    component: () => import('@/pages/admin/children/SystemUser/Index.vue'),
  },
]