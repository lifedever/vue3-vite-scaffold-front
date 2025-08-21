<script setup lang="ts">
  import { computed, onMounted, watch } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import MicroLayout from './MicroLayout.vue';
  import { handleMicroAppAutoRedirect } from '@/utils/microAppRouteHelper';
  import { useMicroAppStore } from '@/store/modules/microApp.ts';
  import type { MenuItem } from '@/config/micro/menu';

  /**
   * 通用的微应用页面组件
   * 任何需要微应用框架的页面都可以使用这个组件
   * 支持通过 menus 属性自定义菜单数据，或使用默认菜单系统
   */

  interface Props {
    /** 自定义菜单数据，如果提供则使用此数据，否则使用默认的菜单系统 */
    menus?: MenuItem[];
  }

  const props = defineProps<Props>();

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
      // 必须有自定义菜单才能进行自动跳转
      if (props.menus && props.menus.length > 0) {
        await handleMicroAppAutoRedirect(router, route, props.menus);
      } else {
        console.warn('⚠️ 未提供自定义菜单数据，无法进行自动跳转');
      }
    }
  });
</script>

<template>
  <micro-layout :menus="props.menus">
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
