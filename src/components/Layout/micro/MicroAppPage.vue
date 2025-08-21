<script setup lang="ts">
  import { computed, onMounted, watch } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import MicroLayout from './MicroLayout.vue';
  import { handleMicroAppAutoRedirect } from '@/utils/microAppRouteHelper';
  import { useMicroAppStore } from '@/store/modules/microApp.ts';
  /**
   * 通用的微应用页面组件
   * 任何需要微应用框架的页面都可以使用这个组件
   * 自动处理默认路由跳转逻辑
   */

  const microAppStore = useMicroAppStore();
  const route = useRoute();
  const router = useRouter();
  const currentApp = computed(() => microAppStore.getCurrentMicroApp);

  watch(
    () => currentApp.value?.id,
    app => {
      if (app && currentApp.value) {
        document.title = `${currentApp.value.title} | ${import.meta.env.VITE_APP_NAME}`;
      }
    },
    {
      immediate: true,
    }
  );

  onMounted(async () => {
    // 检查是否有app参数（外部URL微应用）
    const appParam = route.query.app as string;

    if (appParam) {
      // 有app参数，说明是外部URL微应用，不需要自动跳转
      console.log(`🌐 外部URL微应用: ${appParam}`);
      document.title = `微前端 - ${appParam}`;
    } else {
      // 没有app参数，尝试自动跳转到第一个菜单（相对路径微应用）
      await handleMicroAppAutoRedirect(router, route);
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

  <!-- 微应用状态显示（调试用） -->
</template>

<style scoped>
  /* 确保页面占满全屏 */
  :deep(.micro-layout) {
    height: 100vh;
    overflow: hidden;
  }
</style>
