<script setup lang="ts">
  import MenuContainer from '@/components/Container/MenuContainer/MenuContainer.vue';
  import { MenuItem } from '@/components/Container/MenuContainer/types';
  import { ref } from 'vue';
  import { menuData } from './menu';
  import IconFont from '@/components/Other/IconFont.vue';
  import { useModal } from '@/components/Modal/index';
  import type { AddModalProps } from './comp/AddModal.types';

  // 默认展开的菜单项
  const defaultOpenKeys = ref<(string | number)[]>([
    'training-plan',
    'training-project', 
    'teaching-resources',
    'certification'

  ]);

  const basicMenuData = ref<MenuItem[]>(menuData);

  const handleClick = () => {
    useModal().open<AddModalProps>({
      component: () => import('./comp/AddModal.vue'),
      modal: {
        title: '添加大学',
      },
      props: {
        title: '添加大学'
      },
      footer: true
    });
  };
</script>

<template>
  <MenuContainer 
    :menu-data="basicMenuData" 
    :show-menu-header="false"
    :default-open-keys="defaultOpenKeys"
  >
    <icon-font base-class="fa-solid fa-building" size="24" />
    <el-button type="primary" @click="handleClick">点击弹窗</el-button>
  </MenuContainer>
</template>

<style scoped lang="less"></style>

