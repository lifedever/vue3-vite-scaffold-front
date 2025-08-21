<script setup lang="ts">
  import MenuContainer from '@/components/Container/MenuContainer/MenuContainer.vue';
  import { MenuItem } from '@/components/Container/MenuContainer/types';
  import { ref } from 'vue';

  const basicMenuData = ref<MenuItem[]>([
    {
      id: 'dashboard',
      label: '仪表盘',
      path: '/dashboard',
    },
    {
      id: 'user-management',
      label: '用户管理',
      children: [
        {
          id: 'user-list',
          label: '用户列表',
          path: '/users',
        },
        {
          id: 'user-roles',
          label: '角色管理',
          path: '/roles',
        },
        {
          id: 'user-permissions',
          label: '权限管理',
          path: '/permissions',
          disabled: true,
        },
      ],
    },
  ]);
</script>

<template>
  <MenuContainer :menu-data="basicMenuData" :show-menu-header="false"></MenuContainer>
</template>

<style scoped lang="less"></style>
