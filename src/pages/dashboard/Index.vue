<script setup lang="ts">
  import MicroAppPage from '@/components/Layout/micro/MicroAppPage.vue';
  import { customMenuData } from './menuData';
  
</script>

<template>
  <!-- 传入默认菜单数据以保持向后兼容 -->
  <micro-app-page :menus="customMenuData" />
</template>
