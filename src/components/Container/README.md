# Container 组件库

这里包含了项目中使用的各种容器组件，用于构建页面布局和业务逻辑的封装。

## 组件列表

### BaseContainer
基础容器组件，提供了页面的基本布局结构。

**特性：**
- 支持头部、内容、底部区域
- 可配置透明模式和无内边距模式
- 支持 flex 布局（行/列）
- 内置加载状态
- 支持面包屑导航和返回按钮

**使用示例：**
```vue
<template>
  <base-container :loading="loading" title="页面标题">
    <template #headRight>
      <el-button type="primary">操作按钮</el-button>
    </template>
    
    <!-- 主要内容 -->
    <div>页面内容</div>
    
    <template #footer>
      <div>底部内容</div>
    </template>
  </base-container>
</template>
```

### TableContainer
表格容器组件，基于 BaseContainer 封装，专门用于表格页面。

**特性：**
- 内置 Element Plus 表格
- 支持分页、排序、选择
- 自动数据加载和状态管理
- 支持搜索和查询
- 可配置序号列和选择列

**使用示例：**
```vue
<template>
  <table-container
    :url="'/api/users'"
    :query="searchQuery"
    @load="handleDataLoad"
  >
    <el-table-column prop="name" label="姓名" />
    <el-table-column prop="email" label="邮箱" />
    <el-table-column prop="status" label="状态" />
  </table-container>
</template>
```

### TreeContainer
树形容器组件，提供左侧树形结构和右侧内容区域的布局。

**特性：**
- 左侧树形导航
- 右侧内容区域
- 可配置树形数据源
- 支持节点点击事件
- 可调整左侧宽度

**使用示例：**
```vue
<template>
  <tree-container
    :url="'/api/tree-data'"
    :left-width="250"
    @node-click="handleNodeClick"
  >
    <div>右侧内容区域</div>
  </tree-container>
</template>
```

### TreeTableContainer
树表容器组件，结合了树形导航和表格展示。

**特性：**
- 左侧树形导航
- 右侧表格展示
- 树节点与表格数据联动
- 支持空状态展示

**使用示例：**
```vue
<template>
  <tree-table-container
    :tree-url="'/api/categories'"
    :table-url="'/api/products'"
    @node-click="handleCategorySelect"
  >
    <el-table-column prop="name" label="产品名称" />
    <el-table-column prop="price" label="价格" />
  </tree-table-container>
</template>
```

### MenuContainer ⭐ 新组件
菜单容器组件，提供左侧菜单导航和右侧业务内容区域。

**特性：**
- 左侧菜单导航（支持多级菜单）
- 右侧业务内容区域
- 支持菜单折叠/展开
- 支持亮色/暗色主题
- 内置面包屑导航
- 支持菜单图标和徽章
- 响应式设计（移动端适配）
- 完整的 TypeScript 支持

**Props:**
```typescript
interface MenuContainerProps {
  menuData?: MenuItem[];           // 菜单数据
  menuWidth?: number | string;     // 菜单宽度，默认 240px
  collapsible?: boolean;           // 是否可折叠，默认 false
  defaultCollapsed?: boolean;      // 默认是否折叠，默认 false
  mode?: 'vertical' | 'horizontal'; // 菜单模式，默认 'vertical'
  theme?: 'light' | 'dark';        // 主题，默认 'light'
  activeKey?: string | number;     // 当前激活菜单项
  defaultOpenKeys?: (string | number)[]; // 默认展开的子菜单
  showMenuHeader?: boolean;        // 是否显示菜单头部，默认 true
  menuTitle?: string;              // 菜单标题，默认 '菜单'
  menuIcon?: string;               // 菜单图标
  contentNoPadding?: boolean;      // 内容区域是否无内边距，默认 false
  showBreadcrumb?: boolean;        // 是否显示面包屑，默认 true
  breadcrumbData?: BreadcrumbItem[]; // 面包屑数据
  loading?: boolean;               // 是否加载中
}
```

**使用示例：**
```vue
<template>
  <menu-container
    :menu-data="menuData"
    menu-title="管理系统"
    menu-icon="fa-solid fa-home"
    theme="light"
    :collapsible="true"
    :show-breadcrumb="true"
    :breadcrumb-data="breadcrumbData"
    @menu-click="handleMenuClick"
    @collapse-change="handleCollapseChange"
  >
    <template #header>
      <div>内容头部区域</div>
    </template>

    <!-- 主要内容 -->
    <div>业务内容区域</div>

    <template #footer>
      <div>内容底部区域</div>
    </template>
  </menu-container>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MenuContainer, type MenuItem } from '@/components/Container/MenuContainer';

const menuData = ref<MenuItem[]>([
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
      },
      {
        id: 'user-roles',
        label: '角色管理',
        icon: 'fa-solid fa-user-shield',
        path: '/roles',
      },
    ],
  },
]);

const breadcrumbData = ref([
  { label: '首页', path: '/', icon: 'fa-solid fa-home' },
  { label: '用户管理', path: '/users' },
  { label: '用户列表' },
]);

const handleMenuClick = (item: MenuItem) => {
  console.log('菜单点击:', item);
};

const handleCollapseChange = (collapsed: boolean) => {
  console.log('折叠状态:', collapsed);
};
</script>
```

**菜单数据结构：**
```typescript
interface MenuItem {
  id: string | number;        // 唯一标识
  label: string;              // 显示文本
  icon?: string;              // 图标（FontAwesome）
  disabled?: boolean;         // 是否禁用
  hidden?: boolean;           // 是否隐藏
  children?: MenuItem[];      // 子菜单
  type?: 'item' | 'group' | 'divider'; // 类型
  path?: string;              // 路由路径
  badge?: number | string;    // 徽章
  badgeType?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}
```

## 修复的问题

1. **TreeTableContainer**: 修复了缺少 `import { ref }` 的问题
2. **BaseContainer**: 优化了透明模式的样式，增强了样式覆盖的稳定性
3. **代码规范**: 修复了未使用变量的警告

## 最佳实践

1. **组件选择**：
   - 简单页面使用 `BaseContainer`
   - 表格页面使用 `TableContainer`
   - 需要树形导航的页面使用 `TreeContainer`
   - 需要菜单导航的系统使用 `MenuContainer`

2. **样式定制**：
   - 使用 CSS 变量进行主题定制
   - 通过 `className` 属性添加自定义样式
   - 利用插槽系统进行内容定制

3. **性能优化**：
   - 大数据量表格使用虚拟滚动
   - 菜单数据使用懒加载
   - 合理使用组件的 `loading` 状态

4. **响应式设计**：
   - `MenuContainer` 内置移动端适配
   - 其他容器组件建议配合 CSS 媒体查询使用
