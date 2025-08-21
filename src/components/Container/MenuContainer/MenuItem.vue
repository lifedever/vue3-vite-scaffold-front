<script setup lang="ts">
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';
  import type { MenuItem as MenuItemType } from './types';

  interface Props {
    item: MenuItemType;
    collapsed?: boolean;
    theme?: 'light' | 'dark';
  }

  interface Emits {
    click: [item: MenuItemType];
  }

  const props = withDefaults(defineProps<Props>(), {
    collapsed: false,
    theme: 'light',
  });

  const emit = defineEmits<Emits>();

  const handleClick = () => {
    emit('click', props.item);
  };
</script>

<template>
  <template v-if="!item.hidden">
    <!-- 分割线 -->
    <el-divider v-if="item.type === 'divider'" />

    <!-- 菜单组 -->
    <el-menu-item-group
      v-else-if="item.type === 'group'"
      :title="item.label"
    >
      <template v-for="child in item.children" :key="child.id">
        <menu-item
          :item="child"
          :collapsed="collapsed"
          :theme="theme"
          @click="$emit('click', child)"
        />
      </template>
    </el-menu-item-group>

    <!-- 有子菜单的项 -->
    <el-sub-menu
      v-else-if="item.children && item.children.length > 0"
      :index="item.id.toString()"
      :disabled="item.disabled"
    >
      <template #title>
        <div class="menu-item-content">
          <font-awesome-icon
            v-if="item.icon"
            :icon="item.icon"
            class="menu-item-icon"
          />
          <span
            v-if="!collapsed"
            class="menu-item-label"
          >
            {{ item.label }}
          </span>
          <el-badge
            v-if="!collapsed && (item.badge || item.badge === 0)"
            :value="item.badge"
            :type="item.badgeType || 'primary'"
            class="menu-item-badge"
          />
        </div>
      </template>
      
      <template v-for="child in item.children" :key="child.id">
        <menu-item
          :item="child"
          :collapsed="false"
          :theme="theme"
          @click="$emit('click', child)"
        />
      </template>
    </el-sub-menu>

    <!-- 普通菜单项 -->
    <el-menu-item
      v-else
      :index="item.id.toString()"
      :disabled="item.disabled"
      @click="handleClick"
    >
      <div class="menu-item-content">
        <font-awesome-icon
          v-if="item.icon"
          :icon="item.icon"
          class="menu-item-icon"
        />
        <span
          v-if="!collapsed"
          class="menu-item-label"
        >
          {{ item.label }}
        </span>
        <el-badge
          v-if="!collapsed && (item.badge || item.badge === 0)"
          :value="item.badge"
          :type="item.badgeType || 'primary'"
          class="menu-item-badge"
        />
      </div>
      
      <!-- 折叠时的 tooltip -->
      <el-tooltip
        v-if="collapsed && item.label"
        :content="item.label"
        placement="right"
        :show-after="500"
      >
        <template #reference>
          <span class="menu-item-collapsed-placeholder"></span>
        </template>
      </el-tooltip>
    </el-menu-item>
  </template>
</template>

<style scoped lang="less">
  .menu-item-content {
    display: flex;
    align-items: center;
    width: 100%;
  }

  .menu-item-icon {
    font-size: 16px;
    margin-right: 12px;
    flex-shrink: 0;
    width: 16px;
    text-align: center;
  }

  .menu-item-label {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .menu-item-badge {
    margin-left: auto;
    flex-shrink: 0;
  }

  .menu-item-collapsed-placeholder {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }

  // 菜单组样式优化
  :deep(.el-menu-item-group__title) {
    padding: 8px 16px 4px;
    font-size: 12px;
    color: var(--el-text-color-secondary);
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  // 子菜单项缩进
  :deep(.el-menu--inline .el-menu-item) {
    padding-left: 48px !important;
  }

  :deep(.el-menu--inline .el-menu-item-group .el-menu-item) {
    padding-left: 64px !important;
  }
</style>