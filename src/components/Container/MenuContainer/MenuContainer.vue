<script setup lang="ts">
  import { computed, reactive, ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';
  // @ts-ignore
  import MenuItem from './MenuItem.vue';
  import type {
    MenuContainerProps,
    MenuContainerEmits,
    MenuContainerExpose,
    MenuItem as MenuItemType,
    BreadcrumbItem,
  } from './types';

  // Props
  const props = withDefaults(defineProps<MenuContainerProps>(), {
    menuData: () => [],
    menuWidth: 200,
    collapsible: false,
    defaultCollapsed: false,
    mode: 'vertical',
    theme: 'light',
    defaultOpenKeys: () => [],
    showMenuHeader: true,
    menuTitle: '菜单',
    menuIcon: 'fa-solid fa-bars',
    contentNoPadding: false,
    showBreadcrumb: true,
    breadcrumbData: () => [],
    loading: false,
  });

  // Emits
  const emit = defineEmits<MenuContainerEmits>();

  // Router
  const router = useRouter();

  // Refs
  const menuRef = ref();

  // Reactive data
  const data = reactive({
    collapsed: props.defaultCollapsed,
    activeKey: props.activeKey,
    openKeys: [...props.defaultOpenKeys],
  });

  // Computed
  const menuWidthComputed = computed(() => {
    if (data.collapsed) {
      return '64px';
    }
    return typeof props.menuWidth === 'number'
      ? `${props.menuWidth}px`
      : props.menuWidth;
  });

  // Methods
  const toggleCollapse = () => {
    data.collapsed = !data.collapsed;
    emit('collapseChange', data.collapsed);
  };

  const setCollapsed = (collapsed: boolean) => {
    data.collapsed = collapsed;
    emit('collapseChange', data.collapsed);
  };

  const setActiveKey = (key: string | number) => {
    data.activeKey = key;
    menuRef.value?.setActiveIndex?.(key.toString());
  };

  const getActiveKey = () => {
    return data.activeKey;
  };

  const getCollapsed = () => {
    return data.collapsed;
  };

  const openSubmenu = (keys: (string | number)[]) => {
    data.openKeys = [...new Set([...data.openKeys, ...keys])];
  };

  const closeSubmenu = (keys: (string | number)[]) => {
    data.openKeys = data.openKeys.filter(key => !keys.includes(key));
  };

  const handleMenuSelect = (index: string) => {
    data.activeKey = index;
  };

  const handleMenuOpen = (_index: string, indexPath: string[]) => {
    data.openKeys = [...new Set([...data.openKeys, ...indexPath])];
    emit('openChange', data.openKeys);
  };

  const handleMenuClose = (_index: string, indexPath: string[]) => {
    data.openKeys = data.openKeys.filter(
      key => !indexPath.includes(key.toString())
    );
    emit('openChange', data.openKeys);
  };

  const handleMenuItemClick = (item: MenuItemType) => {
    data.activeKey = item.id;
    emit('menuClick', item, item.id);

    // 如果有路径，进行路由跳转
    if (item.path) {
      router.push(item.path);
    }
  };

  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    emit('breadcrumbClick', item);
  };

  // Watch
  watch(
    () => props.activeKey,
    newVal => {
      if (newVal !== undefined) {
        data.activeKey = newVal;
      }
    },
    { immediate: true }
  );

  watch(
    () => props.defaultCollapsed,
    newVal => {
      data.collapsed = newVal;
    }
  );

  // Expose
  defineExpose<MenuContainerExpose>({
    setActiveKey,
    getActiveKey,
    toggleCollapse,
    setCollapsed,
    getCollapsed,
    openSubmenu,
    closeSubmenu,
  });
</script>

<template>
  <div :class="['menu-container', className]">
    <!-- 左侧菜单区域 -->
    <div
      :class="[
        'menu-container__sidebar',
        menuClassName,
        {
          'menu-container__sidebar--collapsed': data.collapsed,
          'menu-container__sidebar--dark': theme === 'dark',
        },
      ]"
      :style="{ width: menuWidthComputed }"
    >
      <!-- 菜单头部 -->
      <div v-if="showMenuHeader" class="menu-container__sidebar-header">
        <div class="menu-container__sidebar-header-content">
          <font-awesome-icon
            v-if="menuIcon"
            :icon="menuIcon"
            class="menu-container__sidebar-header-icon"
          />
          <span
            v-if="!data.collapsed && menuTitle"
            class="menu-container__sidebar-header-title"
          >
            {{ menuTitle }}
          </span>
        </div>
        <el-button
          v-if="collapsible"
          type="text"
          size="small"
          class="menu-container__sidebar-collapse-btn"
          @click="toggleCollapse"
        >
          <font-awesome-icon
            :icon="
              data.collapsed
                ? 'fa-solid fa-chevron-right'
                : 'fa-solid fa-chevron-left'
            "
          />
        </el-button>
      </div>

      <!-- 菜单内容 -->
      <div class="menu-container__sidebar-content">
        <el-menu
          ref="menuRef"
          :default-active="activeKey?.toString()"
          :default-openeds="defaultOpenKeys?.map(k => k.toString())"
          :collapse="data.collapsed"
          :mode="mode"
          :class="[
            'menu-container__menu',
            {
              'menu-container__menu--dark': theme === 'dark',
            },
          ]"
          @select="handleMenuSelect"
          @open="handleMenuOpen"
          @close="handleMenuClose"
        >
          <template v-for="item in menuData" :key="item.id">
            <menu-item
              :item="item"
              :collapsed="data.collapsed"
              :theme="theme"
              @click="handleMenuItemClick"
            />
          </template>
        </el-menu>
      </div>
    </div>

    <!-- 右侧内容区域 -->
    <div :class="['menu-container__content', contentClassName]">
      <!-- 面包屑导航 -->
      <div
        v-if="showBreadcrumb && (breadcrumbData?.length || $slots.breadcrumb)"
        class="menu-container__breadcrumb"
      >
        <slot name="breadcrumb">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item
              v-for="(item, index) in breadcrumbData"
              :key="index"
              :to="item.path"
              @click="handleBreadcrumbClick(item)"
            >
              <font-awesome-icon
                v-if="item.icon"
                :icon="item.icon"
                class="menu-container__breadcrumb-icon"
              />
              {{ item.label }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </slot>
      </div>

      <!-- 内容头部 -->
      <div v-if="$slots.header" class="menu-container__content-header">
        <slot name="header"></slot>
      </div>

      <!-- 主要内容 -->
      <div
        :class="[
          'menu-container__content-main',
          {
            'menu-container__content-main--no-padding': contentNoPadding,
          },
        ]"
        v-loading="loading"
        element-loading-text="加载中..."
      >
        <slot></slot>
      </div>

      <!-- 内容底部 -->
      <div v-if="$slots.footer" class="menu-container__content-footer">
        <slot name="footer"></slot>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
  @import '../../../assets/less/var';

  .menu-container {
    display: flex;
    height: 100%;
    width: 100%;
    overflow: hidden;

    &__sidebar {
      display: flex;
      flex-direction: column;
      background-color: #ffffff;
      border-right: 1px solid var(--el-border-color-light);
      transition: width 0.3s ease;
      overflow: hidden;

      &--collapsed {
        .menu-container__sidebar-header-title {
          opacity: 0;
          width: 0;
        }
      }

      &--dark {
        background-color: #304156;
        border-right-color: #4a5568;
      }
    }

    &__sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      border-bottom: 1px solid var(--el-border-color-light);
      min-height: 56px;

      .menu-container__sidebar--dark & {
        border-bottom-color: #4a5568;
        color: #ffffff;
      }
    }

    &__sidebar-header-content {
      display: flex;
      align-items: center;
      flex: 1;
      overflow: hidden;
    }

    &__sidebar-header-icon {
      font-size: 18px;
      margin-right: 12px;
      flex-shrink: 0;
    }

    &__sidebar-header-title {
      font-size: 16px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: all 0.3s ease;
    }

    &__sidebar-collapse-btn {
      flex-shrink: 0;
      width: 24px;
      height: 24px;
      padding: 0;
      margin-left: 8px;

      .menu-container__sidebar--dark & {
        color: #ffffff;

        &:hover {
          background-color: #4a5568;
        }
      }
    }

    &__sidebar-content {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
    }

    &__menu {
      border: none;
      background-color: transparent;

      &--dark {
        background-color: transparent;

        :deep(.el-menu-item),
        :deep(.el-sub-menu__title) {
          color: #bfcbd9;

          &:hover {
            background-color: #4a5568 !important;
            color: #ffffff;
          }
        }

        :deep(.el-menu-item.is-active) {
          background-color: var(--el-color-primary) !important;
          color: #ffffff;
        }

        :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
          color: var(--el-color-primary);
        }
      }

      :deep(.el-menu-item) {
        height: 48px;
        line-height: 48px;
        padding: 0 16px;

        &.is-active {
          background-color: var(--el-color-primary-light-9);
          color: var(--el-color-primary);
          border-right: 3px solid var(--el-color-primary);
        }
      }

      :deep(.el-sub-menu__title) {
        height: 48px;
        line-height: 48px;
        padding: 0 16px;
      }
    }

    &__content {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      background-color: #f8f9fa;
    }

    &__breadcrumb {
      padding: 12px 16px;
      background-color: #ffffff;
      border-bottom: 1px solid var(--el-border-color-light);
    }

    &__breadcrumb-icon {
      margin-right: 4px;
    }

    &__content-header {
      background-color: #ffffff;
      border-bottom: 1px solid var(--el-border-color-light);
      padding: 16px;
    }

    &__content-main {
      flex: 1;
      overflow: auto;
      padding: 16px;

      &--no-padding {
        padding: 0;
      }
    }

    &__content-footer {
      background-color: #ffffff;
      border-top: 1px solid var(--el-border-color-light);
      padding: 16px;
    }
  }

  // 响应式设计
  @media (max-width: 768px) {
    .menu-container {
      &__sidebar {
        position: absolute;
        left: 0;
        top: 0;
        height: 100%;
        z-index: 1000;
        box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);

        &--collapsed {
          transform: translateX(-100%);
        }
      }

      &__content {
        width: 100%;
      }
    }
  }
</style>
