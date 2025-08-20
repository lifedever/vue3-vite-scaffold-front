import type { RouteRecordRaw } from 'vue-router';
import { generateAutoRoutes } from './autoRoutes';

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
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/',
  },
];

// 生成自动路由
const autoRoutes = generateAutoRoutes();

// 合并所有路由
const allRoutes: RouteRecordRaw[] = [
  ...constantRoutes,
  ...autoRoutes
];

export default allRoutes;
