export default [
  {
    path: 'qy/wechat/logs',
    name: 'AdminQyWeChatLog',
    meta: {
      title: '企微关注记录',
      menu: 'AdminQyWeChatLog',
    },
    component: () => import('./Index.vue'),
  }
]