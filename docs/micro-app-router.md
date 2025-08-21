# 🚀 微应用路由系统

## 概述

微应用路由系统是一个深度改造的路由解决方案，实现了微应用内部路由跳转在app-container中进行，而不是替换整个浏览器页面。

## 🎯 核心特性

### ✅ 容器内路由切换
- 所有相对路径微应用的路由跳转都在app-container中进行
- 不会替换整个浏览器页面，保持微应用环境
- 支持路由历史管理和状态保持

### ✅ 自动组件映射
- 基于现有的自动路由生成器获取组件映射
- 支持动态路由参数解析
- 自动发现和注册新的路由组件

### ✅ 双模式导航
- **声明式导航**：使用`MicroAppLink`组件
- **编程式导航**：使用`useMicroAppRouter`组合式函数

### ✅ 完整的路由状态管理
- 路由历史记录
- 路由参数和查询参数
- 路由状态缓存和恢复

## 🏗️ 架构设计

```
┌─────────────────────────────────────────────────────────────┐
│                    微应用路由系统架构                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────┐    ┌─────────────────┐                │
│  │  MicroAppRouter │    │ useMicroAppRouter│                │
│  │   (路由管理器)    │    │   (组合式函数)    │                │
│  └─────────────────┘    └─────────────────┘                │
│           │                       │                        │
│           ▼                       ▼                        │
│  ┌─────────────────┐    ┌─────────────────┐                │
│  │ AutoRouteGenerator│   │  MicroAppLink   │                │
│  │  (自动路由生成)    │    │   (路由链接)     │                │
│  └─────────────────┘    └─────────────────┘                │
│           │                       │                        │
│           ▼                       ▼                        │
│  ┌─────────────────────────────────────────┐                │
│  │         MicroMainIframe                 │                │
│  │        (微应用容器)                      │                │
│  └─────────────────────────────────────────┘                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 📁 文件结构

```
src/
├── utils/
│   └── microAppRouter.ts          # 微应用路由管理器
├── composables/
│   └── useMicroAppRouter.ts       # 微应用路由组合式函数
├── components/
│   ├── Layout/micro/
│   │   └── MicroMainIframe.vue    # 微应用容器（已改造）
│   └── MicroApp/
│       └── MicroAppLink.vue       # 微应用路由链接组件
└── pages/
    ├── example/Index.vue          # 示例页面（演示路由跳转）
    └── test-micro-route/Index.vue # 路由测试页面
```

## 🔧 使用方法

### 1. 声明式导航

使用`MicroAppLink`组件进行路由跳转：

```vue
<template>
  <micro-app-link to="/user" class="nav-link">
    <el-button type="primary">跳转到用户页面</el-button>
  </micro-app-link>
  
  <micro-app-link to="/dashboard" :query="{ tab: 'analytics' }">
    <el-button type="success">跳转到仪表盘</el-button>
  </micro-app-link>
</template>
```

### 2. 编程式导航

使用`useMicroAppRouter`组合式函数：

```vue
<script setup lang="ts">
import { useMicroAppRouter } from '@/composables/useMicroAppRouter';

const { push, replace, back, currentRoute, isInMicroApp } = useMicroAppRouter();

// 导航到指定路径
const navigateToUser = () => {
  push('/user');
};

// 带查询参数导航
const navigateWithQuery = () => {
  push('/dashboard', { tab: 'analytics', date: '2024-01-01' });
};

// 替换当前路由
const replaceRoute = () => {
  replace('/settings');
};

// 返回上一页
const goBack = () => {
  back();
};
</script>
```

### 3. 路由状态访问

```vue
<template>
  <div>
    <p>当前路径: {{ currentRoute?.currentPath }}</p>
    <p>路由参数: {{ JSON.stringify(currentRoute?.params) }}</p>
    <p>查询参数: {{ JSON.stringify(currentRoute?.query) }}</p>
    <p>微应用环境: {{ isInMicroApp ? '是' : '否' }}</p>
  </div>
</template>
```

## 🎯 测试页面

### 1. 示例页面
- **路径**: `/micro-app/system?app=local-example`
- **功能**: 演示微应用内部路由跳转
- **特点**: 包含多种导航方式的演示

### 2. 路由测试页面
- **路径**: `/test-micro-route`
- **功能**: 测试微应用路由系统功能
- **特点**: 提供详细的测试结果和状态信息

### 3. 调试工具页面
- **路径**: `/debug/micro-apps`
- **功能**: 调试微应用加载和路由映射
- **特点**: 可视化显示支持的路由和加载状态

## ⚙️ 配置说明

### 路由映射配置

微应用路由管理器会自动从以下来源获取路由映射：

1. **自动路由生成器**: 基于文件系统结构自动生成
2. **手动路由映射**: 在`MicroAppRouter`中手动添加

```typescript
// 手动添加路由映射
const manualRoutes = {
  '/dashboard': () => import('@/pages/dashboard/Index.vue'),
  '/user': () => import('@/pages/user/Index.vue'),
  '/settings': () => import('@/pages/settings/Index.vue'),
  '/example': () => import('@/pages/example/Index.vue'),
};
```

### 菜单配置

在`src/pages/micro-app/menuData.ts`中配置微应用菜单：

```typescript
{
  id: 'local-example',
  title: '示例页面',
  icon: 'fa-solid fa-grid',
  path: '/micro/local-example',
  url: '/example', // 相对路径，会在容器中加载
  meta: {
    isMicroApp: true,
    description: '示例页面（相对路径，容器内加载组件）',
  },
}
```

## 🔍 工作原理

### 1. 路由拦截
- 微应用容器监听路由变化
- 拦截相对路径的路由跳转
- 在容器内进行组件切换

### 2. 组件映射
- 使用自动路由生成器获取组件映射
- 支持动态路由参数解析
- 缓存组件加载结果

### 3. 状态管理
- 维护路由历史记录
- 管理路由参数和查询参数
- 提供路由状态的响应式访问

## 🎉 优势特点

### ✅ 性能优势
- 避免整页刷新，提升用户体验
- 组件级别的路由切换，性能更好
- 支持组件缓存和复用

### ✅ 开发体验
- 与现有路由系统无缝集成
- 提供完整的TypeScript类型支持
- 丰富的调试和测试工具

### ✅ 扩展性
- 基于现有自动路由生成器
- 支持动态添加新的路由映射
- 灵活的配置和定制选项

## 🚀 下一步计划

1. **路由守卫**: 添加微应用路由守卫支持
2. **路由缓存**: 实现路由组件的智能缓存
3. **动画过渡**: 添加路由切换动画效果
4. **错误处理**: 完善路由加载失败的处理机制

---

通过这个微应用路由系统，您现在可以在微应用中实现真正的"单页应用"体验，所有路由跳转都在容器内进行，不会影响整个浏览器页面的状态。🎯
