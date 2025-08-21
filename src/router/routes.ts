import type { RouteRecordRaw } from 'vue-router';
import { generateAutoRoutes } from './autoRoutes';

const constantRoutes: RouteRecordRaw[] = [
  {
    name: 'Index',
    path: '/',
    redirect: '/micro-app'
    // component: () => import('@/pages/index/Index.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/404/Index.vue'),
    meta: {
      title: '页面未找到',
      anonymous: true,
    },
  },
];

// 生成自动路由（包含嵌套结构）
let autoRoutes: RouteRecordRaw[] = [];
try {
  console.log('🔄 开始生成自动路由...');
  autoRoutes = generateAutoRoutes();
  console.log('✅ 自动路由生成成功，数量:', autoRoutes.length);
  console.log('📋 生成的路由:', autoRoutes);
} catch (error) {
  console.error('❌ 自动路由生成失败:', error);
  autoRoutes = [];
}

// 合并所有路由
const allRoutes: RouteRecordRaw[] = [
  ...constantRoutes,
  ...autoRoutes
];

export default allRoutes;
