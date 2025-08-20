export default [
  {
    name: 'AdminNotFound',
    path: ':pathMatch(.*)*',
    meta: {
      title: '页面未找到',
    },
    component: () => import('./NotFound.vue')
  },
]; 