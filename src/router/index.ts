import { createRouter, createWebHistory } from 'vue-router';
import constantRoutes from './routes';
import { microAppRouter } from '@/utils/microAppRouter';

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior(_to, _from, savedPosition) {
    // 如果有保存的位置（浏览器前进后退），恢复位置
    if (savedPosition) {
      return savedPosition;
    } else {
      // 默认回到顶部
      return { top: 0, behavior: 'smooth' };
    }
  },
});

// 设置微应用路由管理器的Vue Router实例
microAppRouter.setRouter(router);

// 路由守卫（包含微应用状态管理）
router.beforeEach((to, from, next) => {
  console.log(`🧭 路由跳转: ${from.path} -> ${to.path}`);
  // 如果是匿名路由，直接通过
  if (to.meta?.anonymous) {
    next();
  } else {
    // 这里可以添加登录验证逻辑
    // 目前简化为直接通过
    next();
  }
});

export default router;
