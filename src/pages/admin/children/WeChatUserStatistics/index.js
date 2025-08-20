export default [
  {
    path: '/wechat/user/statistics',
    name: 'AdminWeChatUserStatistics',
    meta: {
      title: '用户统计',
      menu: 'AdminWeChatUserStatistics',
    },
    component: () => import('./Index.vue'),
  }
]