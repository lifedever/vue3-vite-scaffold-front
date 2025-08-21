<template>
  <!-- 使用自定义菜单的微应用页面 -->
  <micro-app-page :menus="customMenus">
    <!-- 这里可以放置针对自定义菜单的特殊内容 -->
    <template #default>
      <router-view />
    </template>
  </micro-app-page>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue';
  import MicroAppPage from '@/components/Layout/micro/MicroAppPage.vue';
  import { getCustomMenuData } from '@/pages/custom-menu-demo/customMenuExample.ts';

  /**
   * 自定义菜单演示页面
   * 
   * 这个页面展示了如何使用新的菜单机制：
   * 1. 创建自定义菜单数据文件
   * 2. 通过 MicroAppPage 的 menus 属性传入菜单数据
   * 3. 完全绕过默认的 menuData.ts 文件
   */

  // 模拟用户角色，实际项目中可以从用户状态管理中获取
  const userRole = ref<'admin' | 'user' | 'guest'>('user');

  // 根据用户角色获取自定义菜单
  const customMenus = computed(() => {
    return getCustomMenuData(userRole.value);
  });

  // 演示：动态切换用户角色（实际项目中不需要这个功能）
  const switchRole = (role: 'admin' | 'user' | 'guest') => {
    userRole.value = role;
    console.log(`切换到${role}角色，菜单重新加载`);
  };

  // 在开发环境下提供角色切换功能
  if (import.meta.env.DEV) {
    // @ts-ignore
    window.switchMenuRole = switchRole;
    console.log('开发模式：可使用 window.switchMenuRole("admin"|"user"|"guest") 切换角色');
  }
</script>

<style scoped>
  /* 自定义样式可以在这里添加 */
</style>
