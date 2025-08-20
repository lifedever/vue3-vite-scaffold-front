<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue';
  import MicroLogo from './MicroLogo.vue';
  import MicroMenu from './MicroMenu.vue';
  import MicroHeader from './MicroHeader.vue';
  import MicroMain from './MicroMain.vue';
  import MicroMainWujie from './MicroMainWujie.vue';
  import { useMenu } from '@/config/micro/menu';
  import type { MenuItem } from '@/config/micro/menu/types.ts';

  // 使用菜单系统
  const {
    filteredMenus,
    activeMenuId,
    activeMenu,
    setActiveMenu,
    getMenuParams,
  } = useMenu();

  // 是否使用高级wujie模式
  const useAdvancedMode = ref(false);

  // 当前应用信息
  const currentApp = computed(() => {
    const menu = activeMenu.value;
    if (!menu) return null;

    return {
      id: menu.id,
      title: menu.title,
      url: menu.url || '',
      path: menu.path || '',
      params: getMenuParams(menu.id)
    };
  });

  // 切换菜单
  const handleMenuChange = (menuItem: MenuItem) => {
    setActiveMenu(menuItem.id);
  };

  onMounted(() => {
    // 初始化默认菜单
    if (filteredMenus.value.length > 0 && !activeMenuId.value) {
      setActiveMenu(filteredMenus.value[0].id);
    }
  });
</script>

<template>
  <div class="micro-layout">
    <!-- 左侧区域 -->
    <div class="micro-left">
      <!-- Logo区域 -->
      <div class="micro-logo-section">
        <micro-logo />
      </div>

      <!-- 菜单区域 -->
      <div class="micro-menu-section">
        <micro-menu
          :menu-items="filteredMenus"
          :active-menu="activeMenuId"
          @menu-change="handleMenuChange"
        />
      </div>
    </div>

    <!-- 右侧区域 -->
    <div class="micro-right">
      <!-- 头部区域 -->
      <div class="micro-header-section">
        <micro-header
          :current-app="currentApp"
          v-model:advanced-mode="useAdvancedMode"
        />
      </div>

      <!-- 主内容区域 -->
      <div class="micro-main-section">
        <micro-main-wujie v-if="useAdvancedMode" :current-app="currentApp" />
        <micro-main v-else :current-app="currentApp" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
  .micro-layout {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    background: #f5f5f5;

    .micro-left {
      width: 80px;
      background: #001529;
      display: flex;
      flex-direction: column;
      box-shadow: 2px 0 6px rgba(0, 0, 0, 0.1);
      z-index: 1000;

      .micro-logo-section {
        height: 64px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-bottom: 1px solid #1f1f1f;
      }

      .micro-menu-section {
        flex: 1;
        overflow-y: auto;
        padding: 16px 0;
      }
    }

    .micro-right {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;

      .micro-header-section {
        height: 64px;
        background: white;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        z-index: 999;
      }

      .micro-main-section {
        flex: 1;
        overflow: hidden;
        background: white;
      }
    }
  }
</style>
