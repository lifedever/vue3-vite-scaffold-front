<script setup lang="ts">
  import { Monitor, Setting, User } from '@element-plus/icons-vue';

  interface MenuItem {
    id: string;
    icon: string;
    title: string;
    path: string;
    url: string;
  }

  interface Props {
    menuItems: MenuItem[];
    activeMenu: string;
  }

  interface Emits {
    (e: 'menu-change', menuItem: MenuItem): void;
  }

  const props = defineProps<Props>();
  const emit = defineEmits<Emits>();

  // 图标映射
  const iconMap: Record<string, any> = {
    'el-icon-monitor': Monitor,
    'el-icon-setting': Setting,
    'el-icon-user': User,
  };

  const handleMenuClick = (menuItem: MenuItem) => {
    emit('menu-change', menuItem);
  };
</script>

<template>
  <div class="micro-menu">
    <div 
      v-for="item in menuItems" 
      :key="item.id"
      class="menu-item"
      :class="{ active: activeMenu === item.id }"
      @click="handleMenuClick(item)"
    >
      <div class="menu-icon">
        <el-icon size="20">
          <component :is="iconMap[item.icon] || Monitor" />
        </el-icon>
      </div>
      <div class="menu-title">{{ item.title }}</div>
    </div>
  </div>
</template>

<style scoped lang="less">
.micro-menu {
  .menu-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 64px;
    margin: 8px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    color: rgba(255, 255, 255, 0.7);
    position: relative;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
      color: rgba(255, 255, 255, 0.9);
    }

    &.active {
      background: #1890ff;
      color: white;
      
      &::before {
        content: '';
        position: absolute;
        left: -12px;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 24px;
        background: #1890ff;
        border-radius: 0 2px 2px 0;
      }
    }

    .menu-icon {
      margin-bottom: 4px;
    }

    .menu-title {
      font-size: 11px;
      text-align: center;
      line-height: 1;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}
</style>
