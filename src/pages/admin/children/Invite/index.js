export default [
  {
    name: 'AdminWeChatUserInvite',
    path: 'wechat/users/invite/logs',
    meta: {
      menu: 'AdminWeChatUserInvite',
      title: '邀请记录',
      admin: true,
    },
    component: () => import('@/pages/admin/children/Invite/Index.vue'),
  }
]