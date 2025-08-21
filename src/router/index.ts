import { createRouter, createWebHistory } from 'vue-router';
import constantRoutes from './routes';
import { microAppRouter } from '@/utils/microAppRouter';

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

// 设置微应用路由管理器的Vue Router实例
microAppRouter.setRouter(router);

// 简化的路由守卫
router.beforeEach((to, from, next) => {
  // 如果是匿名路由，直接通过
  console.log('➡️ route from', from);
  console.log('➡️ route to', to);
  
  if (to.meta?.anonymous) {
    next();
  } else {
    // 这里可以添加登录验证逻辑
    // 目前简化为直接通过
    next();
  }
});

export default router;
