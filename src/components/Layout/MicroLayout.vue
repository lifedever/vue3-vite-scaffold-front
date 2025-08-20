<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import MicroLogo from './MicroLogo.vue';
  import MicroMenu from './MicroMenu.vue';
  import MicroHeader from './MicroHeader.vue';
  import MicroMain from './MicroMain.vue';
  import MicroMainWujie from './MicroMainWujie.vue';

  // 菜单数据
  const menuItems = ref([
    {
      id: 'dashboard',
      icon: 'el-icon-monitor',
      title: '仪表盘',
      path: '/micro/dashboard',
      url: 'https://www.baidu.com', // 示例外部应用
    },
    {
      id: 'system',
      icon: 'el-icon-setting',
      title: '系统管理',
      path: '/micro/system',
      url: 'https://element-plus.org', // 示例外部应用
    },
    {
      id: 'user',
      icon: 'el-icon-user',
      title: '用户管理',
      path: '/micro/user',
      url: 'https://cn.vuejs.org', // 示例外部应用
    },
  ]);

  // 当前激活的菜单
  const activeMenu = ref('dashboard');
  const currentApp = ref(menuItems.value[0]);

  // 是否使用高级wujie模式
  const useAdvancedMode = ref(false);

  // 切换菜单
  const handleMenuChange = (menuItem: any) => {
    activeMenu.value = menuItem.id;
    currentApp.value = menuItem;
  };

  onMounted(() => {
    // 初始化第一个应用
    currentApp.value = menuItems.value[0];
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
          :menu-items="menuItems"
          :active-menu="activeMenu"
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
