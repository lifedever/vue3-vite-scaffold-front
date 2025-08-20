<script setup lang="ts">
  import { onMounted } from 'vue';
  import { useRoute } from 'vue-router';
  import MicroLayout from '@/components/Layout/micro/MicroLayout.vue';

  const route = useRoute();

  onMounted(() => {
    // 设置页面标题
    const appParam = route.query.app as string;
    if (appParam) {
      document.title = `微前端 - ${appParam}`;
    } else {
      document.title = '微前端应用';
    }
  });
</script>

<template>
  <micro-layout />
</template>

<style scoped>
  /* 确保页面占满全屏 */
  :deep(.micro-layout) {
    height: 100vh;
    overflow: hidden;
  }
</style>
