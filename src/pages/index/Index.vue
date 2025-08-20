<script setup lang="ts">
  import BaseLayout from '@/components/Layout/BaseLayout.vue';
  import { computed, onMounted, reactive } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';
  import { getRoutePrefix } from '@/router/autoRoutes.ts';
  const router = useRouter();
  const route = useRoute();

  // 示例菜单数据，实际项目中可以从API获取
  const menus = reactive([
    {
      index: getRoutePrefix() + 'Micro-app',
      title: '微应用',
      icon: 'fa-solid fa-grid-2',
    },
    {
      index: getRoutePrefix() + 'Dashboard',
      title: '仪表盘',
      icon: 'fa-solid fa-dashboard',
    },
    {
      index: 'User',
      title: '用户管理',
      icon: 'fa-solid fa-users',
    },
    {
      index: getRoutePrefix() + 'User_Settings',
      title: '用户资料',
      icon: 'fa-solid fa-user',
    },
    {
      index: getRoutePrefix() + 'User_Profile',
      title: '用户设置',
      icon: 'fa-solid fa-gear',
    },
    {
      index: getRoutePrefix() + 'System',
      title: '系统管理',
      icon: 'fa-solid fa-sliders',
    },
  ]);

  const menuTitle = computed(() => route.meta?.title || '管理后台');

  const handleSelect = (menu: string) => {
    router.push({
      name: menu,
    });
  };

  onMounted(() => {
    // 初始化逻辑
  });
</script>

<template>
  <base-layout>
    <template v-slot:mainHead>
      <div style="font-size: 16px">
        <span>{{ menuTitle }}</span>
      </div>
    </template>
    <el-container class="base-container">
      <el-aside width="200px" style="background: #ffffff; padding: 5px 4px">
        <el-menu
          unique-opened
          style="height: calc(100vh - 120px); border-right: none"
          :default-active="route.name"
          @select="handleSelect"
        >
          <el-menu-item
            v-for="menu in menus"
            :key="menu.index"
            :index="menu.index"
          >
            <template #title>
              <span style="width: 20px; line-height: 1">
                <font-awesome-icon :icon="menu.icon"></font-awesome-icon>
              </span>
              <span>{{ menu.title }}</span>
            </template>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main style="padding: 0 10px">
        <div class="welcome-content">
          <el-card>
            <h2>欢迎使用Vue3 + TypeScript 脚手架</h2>
            <p>
              这是一个基于Vue3、TypeScript、Vite、Element Plus的前端脚手架项目。
            </p>
            <el-divider />
            <h3>主要特性：</h3>
            <ul>
              <li>Vue 3 + TypeScript</li>
              <li>Vite 构建工具</li>
              <li>Element Plus UI组件库</li>
              <li>Vue Router 4</li>
              <li>Pinia 状态管理</li>
              <li>封装的通用组件</li>
              <li>🆕 集成腾讯wujie微前端框架</li>
            </ul>
            <el-divider />
            <h3>快速体验：</h3>
            <div class="quick-actions">
              <el-button type="primary" @click="router.push('/micro')">
                体验微前端应用
              </el-button>
              <el-button type="success" @click="router.push('/dashboard')">
                查看仪表盘
              </el-button>
              <el-button type="info" @click="router.push('/users')">
                用户管理
              </el-button>
              <el-button type="warning" @click="router.push('/system')">
                系统管理
              </el-button>
            </div>
          </el-card>
        </div>
      </el-main>
    </el-container>
  </base-layout>
</template>

<style scoped lang="less">
  .base-container {
    height: 100%;
  }

  .welcome-content {
    padding: 20px;

    h2 {
      color: var(--el-color-primary);
      margin-bottom: 16px;
    }

    h3 {
      margin: 16px 0 8px 0;
    }

    ul {
      margin: 0;
      padding-left: 20px;

      li {
        margin: 8px 0;
      }
    }

    .quick-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 10px;
    }
  }

  :deep(.el-menu-item) {
    margin: 2px 0px;

    &.is-active {
      background: var(--el-menu-hover-bg-color);
    }
  }
</style>
