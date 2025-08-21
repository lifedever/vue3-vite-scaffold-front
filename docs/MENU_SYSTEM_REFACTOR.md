# 菜单系统重构说明

## 概述

为了让微应用的菜单加载机制更加通用和灵活，我们对菜单系统进行了重构。现在 `MicroAppPage` 组件支持通过 `menus` 属性直接传入菜单数据，开发者可以完全自定义菜单配置，而不依赖于默认的 `menuData.ts` 文件。

## 主要变更

### 1. MicroAppPage 组件增强

`MicroAppPage` 组件现在支持 `menus` 属性：

```typescript
interface Props {
  /** 自定义菜单数据，如果提供则使用此数据，否则使用默认的菜单系统 */
  menus?: MenuItem[];
}
```

### 2. 简化的菜单系统

- ✅ **移除** 复杂的远程菜单加载逻辑
- ✅ **简化** 菜单管理器，只保留本地菜单功能
- ✅ **统一** 通过 props 传递菜单数据
- ✅ **保留** 向后兼容性，不传 menus 属性时使用默认菜单

### 3. 灵活的菜单配置

开发者现在可以：
- 创建自定义菜单文件替代默认的 `menuData.ts`
- 根据业务需求动态生成菜单
- 实现用户权限相关的菜单过滤
- 一键适配不同的业务场景

## 使用方法

### 方法一：使用默认菜单（向后兼容）

```vue
<template>
  <!-- 不传 menus 属性，使用默认的 menuData.ts -->
  <micro-app-page>
    <router-view />
  </micro-app-page>
</template>

<script setup>
import MicroAppPage from '@/components/Layout/micro/MicroAppPage.vue';
</script>
```

### 方法二：使用自定义菜单

#### 1. 创建自定义菜单文件

```typescript
// src/config/custom-menus/businessMenus.ts
import type { MenuItem } from '@/config/micro/menu/types';

export const businessMenus: MenuItem[] = [
  {
    id: 'business-dashboard',
    title: '业务仪表板',
    icon: 'fa-solid fa-tachometer-alt',
    path: '/micro/business-dashboard',
    url: '/micro-app/business/dashboard',
    meta: {
      isMicroApp: true,
      description: '业务数据仪表板',
      requireAuth: false,
      hidden: false,
      params: {
        theme: 'business',
        dataSource: 'business-api'
      }
    }
  },
  // ... 更多菜单项
];

// 支持动态菜单生成
export const getBusinessMenus = (userRole: string): MenuItem[] => {
  const menus = [...businessMenus];
  
  // 根据用户角色过滤菜单
  if (userRole === 'guest') {
    return menus.filter(menu => !menu.meta?.requireAuth);
  }
  
  return menus;
};
```

#### 2. 在页面中使用自定义菜单

```vue
<template>
  <micro-app-page :menus="customMenus">
    <router-view />
  </micro-app-page>
</template>

<script setup>
import { computed } from 'vue';
import MicroAppPage from '@/components/Layout/micro/MicroAppPage.vue';
import { getBusinessMenus } from '@/config/custom-menus/businessMenus';
import { useUserStore } from '@/store/modules/user';

const userStore = useUserStore();

// 根据用户角色动态生成菜单
const customMenus = computed(() => {
  return getBusinessMenus(userStore.userRole);
});
</script>
```

### 方法三：动态菜单（从 API 获取）

```vue
<template>
  <micro-app-page :menus="dynamicMenus">
    <router-view />
  </micro-app-page>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import MicroAppPage from '@/components/Layout/micro/MicroAppPage.vue';
import type { MenuItem } from '@/config/micro/menu/types';

const dynamicMenus = ref<MenuItem[]>([]);

onMounted(async () => {
  try {
    // 从 API 获取菜单数据
    const response = await fetch('/api/user/menus');
    const menuData = await response.json();
    
    // 转换为标准菜单格式
    dynamicMenus.value = menuData.map(item => ({
      id: item.id,
      title: item.title,
      icon: item.icon,
      path: item.path,
      url: item.url,
      meta: {
        isMicroApp: item.isMicroApp,
        description: item.description,
        requireAuth: item.requireAuth,
        hidden: item.hidden,
        params: item.params || {}
      }
    }));
  } catch (error) {
    console.error('加载菜单失败:', error);
    // 可以设置默认菜单或显示错误状态
  }
});
</script>
```

## 菜单数据格式

菜单项必须符合 `MenuItem` 接口：

```typescript
interface MenuItem {
  /** 菜单唯一标识 */
  id: string;
  /** 菜单显示标题 */
  title: string;
  /** FontAwesome图标类名 */
  icon?: string;
  /** 本地路由路径（用于本地页面） */
  path?: string;
  /** 微应用URL地址（用于微应用） */
  url?: string;
  /** 子菜单列表 */
  children?: MenuItem[];
  /** 菜单元数据配置 */
  meta?: {
    /** 是否为微应用 */
    isMicroApp?: boolean;
    /** iframe配置 */
    iframeConfig?: IframeConfig;
    /** 传递给子应用的参数 */
    params?: Record<string, any>;
    /** 是否需要认证 */
    requireAuth?: boolean;
    /** 是否隐藏菜单 */
    hidden?: boolean;
    /** 菜单描述信息 */
    description?: string;
  };
}
```

## 示例项目

项目中包含了完整的示例：

1. **自定义菜单数据**: `src/config/micro/menu/customMenuExample.ts`
2. **示例页面**: `src/pages/custom-menu-demo/Index.vue`
3. **示例微应用页面**: 
   - `src/pages/micro-app/custom/dashboard/Index.vue`
   - `src/pages/micro-app/custom/analytics/Index.vue`

## 开发建议

### 1. 菜单文件组织

建议按业务模块组织菜单文件：

```
src/config/
├── micro/
│   └── menu/
│       ├── types.ts          # 菜单类型定义
│       ├── menuData.ts       # 默认菜单（可作为备用）
│       └── customMenuExample.ts
├── business-menus/
│   ├── adminMenus.ts         # 管理员菜单
│   ├── userMenus.ts          # 普通用户菜单
│   └── guestMenus.ts         # 访客菜单
└── project-menus/
    ├── projectAMenus.ts      # 项目A的菜单
    └── projectBMenus.ts      # 项目B的菜单
```

### 2. 权限控制

```typescript
// 基于角色的菜单过滤
export const getMenusByRole = (role: string): MenuItem[] => {
  const allMenus = [...baseMenus];
  
  switch (role) {
    case 'admin':
      return allMenus; // 管理员看到所有菜单
    case 'user':
      return allMenus.filter(menu => !menu.meta?.adminOnly);
    case 'guest':
      return allMenus.filter(menu => !menu.meta?.requireAuth);
    default:
      return [];
  }
};
```

### 3. 参数传递

通过菜单的 `meta.params` 可以向微应用传递配置参数：

```typescript
{
  id: 'dashboard',
  title: '仪表板',
  url: '/micro-app/dashboard',
  meta: {
    isMicroApp: true,
    params: {
      theme: 'dark',           // 主题配置
      apiEndpoint: '/api/v1',  // API 端点
      features: ['charts', 'export'], // 功能开关
      refreshInterval: 30000   // 刷新间隔
    }
  }
}
```

## 迁移指南

### 从旧系统迁移

如果你之前使用了复杂的菜单配置，可以按以下步骤迁移：

1. **提取菜单数据**: 将原来的菜单配置提取到独立文件
2. **更新页面组件**: 在页面中导入菜单数据并传递给 `MicroAppPage`
3. **移除远程配置**: 删除相关的远程菜单加载代码
4. **测试验证**: 确保所有菜单功能正常工作

### 保持兼容性

新系统完全向后兼容，如果不传入 `menus` 属性，系统会自动使用默认的 `menuData.ts` 文件。

## 总结

重构后的菜单系统具有以下优势：

- 🎯 **更简洁**: 移除了复杂的远程加载逻辑
- 🔧 **更灵活**: 支持完全自定义的菜单配置
- 🚀 **更高效**: 减少了不必要的网络请求和缓存管理
- 📱 **更通用**: 适应各种业务场景和需求
- 🔒 **更安全**: 开发者完全控制菜单数据来源

现在，`menuData.ts` 文件可以被视为一个普通的业务文件，开发者可以根据需要创建任意数量的菜单配置文件，实现真正的一键适配。
