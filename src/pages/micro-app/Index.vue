<script setup lang="ts">
  import MicroAppPage from '@/components/Layout/micro/MicroAppPage.vue';
  import { localMenuData } from './menuData';
  
  // 使用默认的本地菜单数据
  const defaultMenus = localMenuData;
</script>

<template>
  <!-- 传入默认菜单数据以保持向后兼容 -->
  <micro-app-page :menus="defaultMenus" />
</template>
