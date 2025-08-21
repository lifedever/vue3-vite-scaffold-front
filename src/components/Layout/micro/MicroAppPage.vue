<script setup lang="ts">
  import { onMounted } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import MicroLayout from './MicroLayout.vue';
  import { handleMicroAppAutoRedirect } from '@/utils/microAppRouteHelper';

  /**
   * 通用的微应用页面组件
   * 任何需要微应用框架的页面都可以使用这个组件
   * 自动处理默认路由跳转逻辑
   */

  const route = useRoute();
  const router = useRouter();

  onMounted(async () => {
    // 尝试自动跳转到第一个菜单（通用逻辑）
    const redirected = await handleMicroAppAutoRedirect(router, route);
    if (!redirected) {
      // 如果没有跳转，设置页面标题
      const appParam = route.query.app as string;
      if (appParam) {
        document.title = `微前端 - ${appParam}`;
      } else {
        document.title = '微前端应用';
      }
    }
  });
</script>

<template>
  <micro-layout>
    <!-- 微应用子路由占位符 -->
    <slot>
      <router-view />
    </slot>
  </micro-layout>
</template>

<style scoped>
  /* 确保页面占满全屏 */
  :deep(.micro-layout) {
    height: 100vh;
    overflow: hidden;
  }
</style>
