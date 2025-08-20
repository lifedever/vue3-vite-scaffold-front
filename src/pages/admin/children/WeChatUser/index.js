export default [
  {
    name: 'AdminWeChatUser',
    path: 'wechat/users',
    meta: {
      menu: 'AdminWeChatUser',
      title: '活动用户',
      admin: true,
    },
    component: () => import('@/pages/admin/children/WeChatUser/Index.vue'),
  },
];
