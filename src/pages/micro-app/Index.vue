<script setup lang="ts">
  // 使用通用的微应用页面组件
  import MicroAppPage from '@/components/Layout/micro/MicroAppPage.vue';
  import MicroAppStatus from '@/components/Debug/MicroAppStatus.vue';
</script>

<template>
  <!-- 直接使用通用微应用页面组件 -->
  <micro-app-status></micro-app-status>
  <micro-app-page />
</template>
