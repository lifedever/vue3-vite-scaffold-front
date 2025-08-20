import type { RouteRecordRaw } from 'vue-router';

const constantRoutes: RouteRecordRaw[] = [
  {
    name: 'Index',
    path: '/',
    component: () => import('@/pages/index/Index.vue')
  },
  {
    name: 'MicroApp',
    path: '/micro',
    component: () => import('@/pages/micro/MicroApp.vue'),
    meta: {
      title: '微前端应用',
    },
  },
  {
    name: 'Login',
    path: '/login',
    component: () => import('@/pages/login/Login.vue'),
    meta: {
      title: '登录',
      anonymous: true,
    },
  },
  {
    name: 'Version',
    path: '/version',
    component: () => import('@/pages/version/Version.vue'),
    meta: {
      title: '版本信息',
      anonymous: true,
    },
  },
  {
    name: 'ServerError',
    path: '/server-error',
    component: () => import('@/pages/server-error/ServerError.vue'),
    meta: {
      title: '服务器错误',
      anonymous: true,
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/',
  },
];

export default constantRoutes;
