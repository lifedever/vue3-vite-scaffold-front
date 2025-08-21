<script setup lang="ts">
  import { ref } from 'vue';
  import MenuContainer from './MenuContainer.vue';
  import type { MenuItem, BreadcrumbItem } from './types';

  // 基础菜单数据
  const basicMenuData = ref<MenuItem[]>([
    {
      id: 'dashboard',
      label: '仪表盘',
      icon: 'fa-solid fa-tachometer-alt',
      path: '/dashboard',
    },
    {
      id: 'user-management',
      label: '用户管理',
      icon: 'fa-solid fa-users',
      children: [
        {
          id: 'user-list',
          label: '用户列表',
          icon: 'fa-solid fa-list',
          path: '/users',
          badge: 5,
          badgeType: 'primary',
        },
        {
          id: 'user-roles',
          label: '角色管理',
          icon: 'fa-solid fa-user-shield',
          path: '/roles',
        },
        {
          id: 'user-permissions',
          label: '权限管理',
          icon: 'fa-solid fa-key',
          path: '/permissions',
          disabled: true,
        },
      ],
    },
    {
      id: 'divider-1',
      type: 'divider',
      label: '',
    },
    {
      id: 'system-group',
      label: '系统管理',
      type: 'group',
      children: [
        {
          id: 'system-settings',
          label: '系统设置',
          icon: 'fa-solid fa-cog',
          path: '/settings',
        },
        {
          id: 'system-logs',
          label: '系统日志',
          icon: 'fa-solid fa-file-alt',
          path: '/logs',
          badge: 'NEW',
          badgeType: 'success',
        },
      ],
    },
  ]);

  // 可折叠菜单数据
  const collapsibleMenuData = ref<MenuItem[]>([
    {
      id: 'overview',
      label: '总览',
      icon: 'fa-solid fa-chart-pie',
      path: '/overview',
    },
    {
      id: 'analytics',
      label: '数据分析',
      icon: 'fa-solid fa-chart-bar',
      children: [
        {
          id: 'sales-analytics',
          label: '销售分析',
          icon: 'fa-solid fa-shopping-cart',
          path: '/analytics/sales',
        },
        {
          id: 'user-analytics',
          label: '用户分析',
          icon: 'fa-solid fa-user-chart',
          path: '/analytics/users',
        },
        {
          id: 'traffic-analytics',
          label: '流量分析',
          icon: 'fa-solid fa-globe',
          path: '/analytics/traffic',
        },
      ],
    },
    {
      id: 'reports',
      label: '报表管理',
      icon: 'fa-solid fa-file-chart',
      children: [
        {
          id: 'financial-reports',
          label: '财务报表',
          icon: 'fa-solid fa-dollar-sign',
          path: '/reports/financial',
        },
        {
          id: 'operational-reports',
          label: '运营报表',
          icon: 'fa-solid fa-tasks',
          path: '/reports/operational',
        },
      ],
    },
  ]);

  // 面包屑数据
  const breadcrumbData = ref<BreadcrumbItem[]>([
    { label: '首页', path: '/', icon: 'fa-solid fa-home' },
    { label: '用户管理', path: '/users' },
    { label: '用户列表' },
  ]);

  // 表格数据
  const tableData = ref([
    { name: '张三', age: 28, address: '北京市朝阳区' },
    { name: '李四', age: 32, address: '上海市浦东新区' },
    { name: '王五', age: 25, address: '广州市天河区' },
  ]);

  // 响应式数据
  const currentMenuItem = ref<MenuItem>();
  const collapsed = ref(false);

  // 事件处理
  const handleMenuClick = (item: MenuItem) => {
    currentMenuItem.value = item;
    console.log('菜单点击:', item);
  };

  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    console.log('面包屑点击:', item);
  };

  const handleCollapseChange = (isCollapsed: boolean) => {
    collapsed.value = isCollapsed;
    console.log('折叠状态变化:', isCollapsed);
  };
</script>

<template>
  <div class="menu-container-example">
    <h2>MenuContainer 组件示例</h2>
    
    <!-- 基础用法 -->
    <div class="example-section">
      <h3>基础用法</h3>
      <div style="height: 600px; border: 1px solid #ddd;">
        <menu-container
          :menu-data="basicMenuData"
          menu-title="基础菜单"
          menu-icon="fa-solid fa-home"
          :show-breadcrumb="true"
          :breadcrumb-data="breadcrumbData"
          @menu-click="handleMenuClick"
          @breadcrumb-click="handleBreadcrumbClick"
        >
          <template #header>
            <div style="padding: 16px; background: #f0f0f0;">
              <h4>内容头部区域</h4>
              <p>当前选中菜单: {{ currentMenuItem?.label || '无' }}</p>
            </div>
          </template>

          <div style="padding: 20px;">
            <h4>主要内容区域</h4>
            <p>这里是右侧的业务内容区域</p>
            <el-card v-if="currentMenuItem" shadow="never">
              <h5>当前菜单项信息：</h5>
              <pre>{{ JSON.stringify(currentMenuItem, null, 2) }}</pre>
            </el-card>
          </div>

          <template #footer>
            <div style="padding: 16px; background: #f0f0f0; text-align: right;">
              <el-button type="primary">保存</el-button>
              <el-button>取消</el-button>
            </div>
          </template>
        </menu-container>
      </div>
    </div>

    <!-- 可折叠菜单 -->
    <div class="example-section">
      <h3>可折叠菜单 (深色主题)</h3>
      <div style="height: 600px; border: 1px solid #ddd;">
        <menu-container
          :menu-data="collapsibleMenuData"
          menu-title="可折叠菜单"
          menu-icon="fa-solid fa-layer-group"
          theme="dark"
          :collapsible="true"
          :default-collapsed="false"
          :menu-width="280"
          :content-no-padding="true"
          @menu-click="handleMenuClick"
          @collapse-change="handleCollapseChange"
        >
          <div style="padding: 20px;">
            <h4>无内边距内容区域</h4>
            <p>折叠状态: {{ collapsed ? '已折叠' : '已展开' }}</p>
            <el-table :data="tableData" style="width: 100%">
              <el-table-column prop="name" label="姓名" />
              <el-table-column prop="age" label="年龄" />
              <el-table-column prop="address" label="地址" />
            </el-table>
          </div>
        </menu-container>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
  .menu-container-example {
    padding: 20px;

    .example-section {
      margin-bottom: 40px;

      h3 {
        margin-bottom: 16px;
        color: #333;
        border-bottom: 2px solid #409eff;
        padding-bottom: 8px;
      }
    }
  }
</style>