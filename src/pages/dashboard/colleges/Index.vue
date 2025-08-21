<script setup lang="ts">
  import MenuContainer from '@/components/Container/MenuContainer/MenuContainer.vue';
  import { MenuItem } from '@/components/Container/MenuContainer/types';
  import { ref } from 'vue';

  // 默认展开的菜单项
  const defaultOpenKeys = ref<(string | number)[]>([
    'training-plan',
    'training-project', 
    'teaching-resources',
    'certification'
  ]);

  const basicMenuData = ref<MenuItem[]>([
    {
      id: 'training-plan',
      label: '培训计划',
      icon: 'fa fa-graduation-cap',
      children: [
        {
          id: 'training-design',
          label: '培训设计',
          path: '/colleges/training-plan/design',
        },
        {
          id: 'enrollment-requirements',
          label: '报名要求',
          path: '/colleges/training-plan/requirements',
        },
        {
          id: 'training-activities',
          label: '培训活动',
          path: '/colleges/training-plan/activities',
        },
      ],
    },
    {
      id: 'training-project',
      label: '培训项目',
      icon: 'fa fa-project-diagram',
      children: [
        {
          id: 'enrollment-plan',
          label: '招生计划',
          path: '/colleges/training-project/enrollment-plan',
        },
        {
          id: 'project-enrollment',
          label: '项目报名',
          path: '/colleges/training-project/enrollment',
        },
        {
          id: 'project-development',
          label: '项目开展',
          path: '/colleges/training-project/development',
        },
      ],
    },
    {
      id: 'teaching-resources',
      label: '教学资源',
      icon: 'fa fa-book-open',
      children: [
        {
          id: 'course-library',
          label: '课程库',
          path: '/colleges/teaching-resources/courses',
        },
        {
          id: 'resource-library',
          label: '资源库',
          path: '/colleges/teaching-resources/resources',
        },
      ],
    },
    {
      id: 'certification',
      label: '认证',
      icon: 'fa fa-certificate',
      children: [
        {
          id: 'certification-customization',
          label: '认证定制',
          path: '/colleges/certification/customization',
        },
        {
          id: 'certificate-management',
          label: '证书管理',
          path: '/colleges/certification/management',
        },
      ],
    },
  ]);
</script>

<template>
  <MenuContainer 
    :menu-data="basicMenuData" 
    :show-menu-header="false"
    :default-open-keys="defaultOpenKeys"
  ></MenuContainer>
</template>

<style scoped lang="less"></style>

