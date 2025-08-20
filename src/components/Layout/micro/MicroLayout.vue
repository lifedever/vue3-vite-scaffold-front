<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import MicroLogo from './MicroLogo.vue';
  import MicroMenu from './MicroMenu.vue';
  import MicroHeader from './MicroHeader.vue';
  import MicroMain from './MicroMain.vue';
  import MicroMainIframe from './MicroMainIframe.vue';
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

  // 路由实例
  const router = useRouter();

  // 当前应用信息
  const currentApp = computed(() => {
    const menu = activeMenu.value;
    if (!menu) return null;

    return {
      id: menu.id,
      title: menu.title,
      url: menu.url || '',
      path: menu.path || '',
      params: getMenuParams(menu.id) || {},
      wujieConfig: menu.meta?.wujieConfig,
    };
  });

  // 缓存当前激活的微应用
  const cacheActiveApp = (appId: string) => {
    localStorage.setItem('micro-app-active', appId);
    sessionStorage.setItem('micro-app-active', appId);
  };

  // 获取缓存的激活应用
  const getCachedActiveApp = (): string | null => {
    // 优先使用sessionStorage（浏览器会话期间有效）
    return sessionStorage.getItem('micro-app-active') ||
           localStorage.getItem('micro-app-active');
  };

  // 切换菜单
  const handleMenuChange = (menuItem: MenuItem) => {
    // 检查是否为微应用
    if (menuItem.meta?.isMicroApp) {
      // 微应用菜单，设置激活状态并更新浏览器地址栏
      setActiveMenu(menuItem.id);
      cacheActiveApp(menuItem.id); // 缓存状态

      // 更新浏览器地址栏，显示当前微应用路径
      const newPath = `/micro-app?app=${menuItem.id}`;
      if (router.currentRoute.value.fullPath !== newPath) {
        router.replace(newPath);
      }
    } else {
      // 本地页面菜单，直接跳转到对应路由
      if (menuItem.path) {
        router.push(menuItem.path);
      }
    }
  };

  onMounted(() => {
    console.log('MicroLayout 组件已挂载，开始恢复状态...');

    // 1. 优先检查URL参数中是否指定了应用
    const urlParams = new URLSearchParams(window.location.search);
    const appParam = urlParams.get('app');

    if (appParam) {
      console.log(`从URL参数恢复应用: ${appParam}`);
      const targetMenu = filteredMenus.value.find(menu => menu.id === appParam);
      if (targetMenu && targetMenu.meta?.isMicroApp) {
        setActiveMenu(appParam);
        cacheActiveApp(appParam); // 更新缓存
        return;
      }
    }

    // 2. 尝试从缓存恢复状态
    const cachedAppId = getCachedActiveApp();
    if (cachedAppId) {
      console.log(`从缓存恢复应用: ${cachedAppId}`);
      const cachedMenu = filteredMenus.value.find(menu => menu.id === cachedAppId);
      if (cachedMenu && cachedMenu.meta?.isMicroApp) {
        setActiveMenu(cachedAppId);
        // 更新浏览器地址栏以匹配缓存状态
        const newPath = `/micro-app?app=${cachedAppId}`;
        if (router.currentRoute.value.fullPath !== newPath) {
          router.replace(newPath);
        }
        return;
      }
    }

    // 3. 最后才使用默认菜单
    console.log('使用默认微应用');
    const defaultMicroApp = filteredMenus.value.find(menu => menu.meta?.isMicroApp);
    if (defaultMicroApp && !activeMenuId.value) {
      setActiveMenu(defaultMicroApp.id);
      cacheActiveApp(defaultMicroApp.id); // 缓存默认选择
      // 更新浏览器地址栏
      const newPath = `/micro-app?app=${defaultMicroApp.id}`;
      if (router.currentRoute.value.fullPath !== newPath) {
        router.replace(newPath);
      }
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
        />
      </div>

      <!-- 主内容区域 -->
      <div class="micro-main-section">
        <micro-main-iframe :current-app="currentApp" />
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
        position: relative;
        z-index: 1; // 确保微应用内容不被左侧菜单覆盖
      }
    }
  }
</style>
