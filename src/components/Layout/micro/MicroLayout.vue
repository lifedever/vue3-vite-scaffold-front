<script setup lang="ts">
  import { computed, onMounted, watch } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import MicroLogo from './MicroLogo.vue';
  import MicroMenu from './MicroMenu.vue';
  import MicroHeader from './MicroHeader.vue';
  import MicroMainIframe from './MicroMainIframe.vue';
  import { useMenu } from '@/config/micro/menu';
  import { createMicroAppRouteHelper } from '@/utils/microAppRouteHelper';
  import { useMicroAppStore } from '@/store/modules/microApp';
  import type { MenuItem } from '@/config/micro/menu';

  interface Props {
    /** 自定义菜单数据，如果提供则使用此数据，否则使用默认的菜单系统 */
    menus?: MenuItem[];
  }

  const props = defineProps<Props>();

  // 使用菜单系统，如果有外部菜单则传入
  const {
    filteredMenus,
    activeMenuId,
    activeMenu,
    setActiveMenu,
    getMenuParams,
  } = useMenu(props.menus ? { menus: props.menus } : undefined);

  // 使用微应用状态管理
  const {
    setCurrentInstance,
    clearCurrentInstance,
  } = useMicroAppStore();

  // 路由实例
  const router = useRouter();
  const route = useRoute();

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
    };
  });

  // 判断是否为相对路径微应用
  const isRelativePathApp = computed(() => {
    return currentApp.value?.url?.startsWith('/') || false;
  });



  // 切换菜单
  const handleMenuChange = (menuItem: MenuItem) => {
    // 检查是否为微应用
    if (menuItem.meta?.isMicroApp) {
      // 微应用菜单，设置激活状态
      setActiveMenu(menuItem.id);
      setCurrentInstance(menuItem);

      // 如果是绝对路径微应用，直接跳转
      if (menuItem.url?.startsWith('/')) {
        console.log(`🔗 跳转到绝对路径微应用: ${menuItem.url}`);
        router.push(menuItem.url).then(() => {
          // 跳转完成后，确保滚动到顶部
          scrollToTop();
        });
      } else {
        // 外部URL微应用，更新浏览器地址栏
        const helper = createMicroAppRouteHelper(router, route);
        const rootPath = helper.getMicroAppRootPath();
        if (rootPath) {
          const newPath = `${rootPath}?app=${menuItem.id}`;
          if (router.currentRoute.value.fullPath !== newPath) {
            router.replace(newPath).then(() => {
              // 跳转完成后，确保滚动到顶部
              scrollToTop();
            });
          }
        }
      }
    } else {
      // 本地页面菜单，跳出微应用框架，清空实例
      console.log('🚪 跳出微应用框架，清空实例');
      clearCurrentInstance();

      // 直接跳转到对应路由
      if (menuItem.path) {
        router.push(menuItem.path);
      }
    }
  };

  // 滚动到顶部的辅助函数
  const scrollToTop = () => {
    // 滚动主内容区域到顶部
    const mainSection = document.querySelector('.relative-app-container');
    if (mainSection) {
      mainSection.scrollTo({ top: 0, behavior: 'smooth' });
      console.log('🔝 微应用内容区域滚动到顶部');
    }

    // 同时滚动整个页面到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 初始化激活菜单
  onMounted(() => {
    console.log('MicroLayout 组件已挂载，开始恢复状态...');

    // 从URL参数获取应用ID
    const appParam = route.query.app as string;
    if (appParam) {
      setActiveMenu(appParam);

      // 查找对应的菜单项并设置到 store
      const menuItem = filteredMenus.value.find(menu => menu.id === appParam);
      if (menuItem) {
        setCurrentInstance(menuItem);
      }

      console.log(`🎯 从URL参数设置菜单: ${appParam}`);
    } else {
      // 如果是嵌套路由，尝试从路径推断菜单
      const menuFromPath = findMenuByPath(route.path);
      if (menuFromPath) {
        setActiveMenu(menuFromPath.id);
        setCurrentInstance(menuFromPath);
        console.log(
          `🎯 从路径推断菜单: ${route.path} -> ${menuFromPath.title}`
        );
      } else {
        console.warn(`🔄 未找到对应菜单`);
      }
    }
  });

  // 根据路径查找对应的菜单项（使用通用助手）
  const findMenuByPath = (path: string): any | null => {
    if (!filteredMenus.value || filteredMenus.value.length === 0) {
      console.warn('⚠️ 未提供菜单数据，无法查找菜单');
      return null;
    }
    const helper = createMicroAppRouteHelper(router, route);
    return helper.findMenuByPath(path, filteredMenus.value);
  };

  // 监听路由变化，自动更新菜单状态
  watch(
    () => route.path,
    newPath => {
      console.log(`🔄 路由变化: ${newPath}`);

      // 使用通用助手检查是否为微应用路由
      const helper = createMicroAppRouteHelper(router, route);
      if (helper.isPathInCurrentMicroApp(newPath)) {
        const menuFromPath = findMenuByPath(newPath);
        if (menuFromPath && menuFromPath.id !== activeMenuId.value) {
          setActiveMenu(menuFromPath.id);
          console.log(`🎯 路由变化自动更新菜单: ${menuFromPath.title}`);
        }
      }
    }
  );

  // 监听URL参数变化（处理外部URL微应用）
  watch(() => route.query.app, (newAppId) => {
    if (newAppId && typeof newAppId === 'string') {
      console.log(`🔄 URL参数变化: app=${newAppId}`);
      if (newAppId !== activeMenuId.value) {
        setActiveMenu(newAppId);

        // 查找对应的菜单项并设置到 store
        const menuItem = filteredMenus.value.find(menu => menu.id === newAppId);
        if (menuItem) {
          setCurrentInstance(menuItem);
        }

        console.log(`🎯 参数变化自动更新菜单: ${newAppId}`);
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
        <micro-header :current-app="currentApp" />
      </div>

      <!-- 主内容区域 -->
      <div class="micro-main-section">
        <!-- 相对路径微应用使用插槽内容 -->
        <div v-if="isRelativePathApp" class="relative-app-container">
          <slot />
        </div>
        <!-- 外部URL微应用使用iframe -->
        <micro-main-iframe v-else :current-app="currentApp" />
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

        .relative-app-container {
          width: 100%;
          height: 100%;
          overflow: auto;
        }
      }
    }
  }
</style>
