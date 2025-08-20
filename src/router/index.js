import { createRouter, createWebHistory } from 'vue-router';
import constantRoutes from './routes';
import { useUserStore } from '@/store/modules/user.js';

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

router.beforeEach((to, from, next) => {
  console.log('form', from);
  console.log('to', to);
  if (to.meta.anonymous) {
    next();
  } else {
    const userStore = useUserStore();
    if (!!userStore.userGet) {
      next();
    } else {
      userStore
        .loadCurrentUser()
        .then(() => {
          next();
        })
        .catch(err => {
          if (err.code === 401) {
            location.href = '/login';
          }
        });
    }
  }
});
export default router;
