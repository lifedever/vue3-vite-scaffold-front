export default [
  {
    path: '/wechat/user/access/logs',
    name: 'AdminWeChatUserLog',
    meta: {
      title: '操作日志',
      menu: 'AdminWeChatUserLog',
    },
    component: () => import('./Index.vue'),
  }
]