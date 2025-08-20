# 自动路由系统

## 概述

本项目实现了基于文件系统的自动路由生成，支持约定大于配置的开发模式，同时提供了灵活的自定义配置选项。

## 基本约定

### 文件结构约定

```
src/pages/
├── login/Index.vue          → /login (通过 index.js 自定义)
├── dashboard/Index.vue      → /dashboard (自动生成: route_Dashboard)
├── user/Index.vue           → /users (通过 index.js 自定义)
├── user/profile/Index.vue   → /user/profile (自动生成: route_User_Profile)
├── system/Index.vue         → /system (自动生成: route_System)
└── 404/Index.vue            → 404错误页面
```

### 路由命名规则

- **自动生成的路由名**: 添加 `route_` 前缀
  - `src/pages/dashboard/Index.vue` → 路由名: `route_Dashboard`
  - `src/pages/user/profile/Index.vue` → 路由名: `route_User_Profile`

- **自定义配置的路由名**: 使用配置文件中指定的名称
  - `src/pages/login/index.js` → 路由名: `Login`

## 自定义路由配置

### index.js 配置文件

在任何页面目录下创建 `index.js` 文件，可以覆盖默认的自动生成路由。

#### 示例 1: 登录页面配置

**文件**: `src/pages/login/index.js`

```javascript
export default [
  {
    name: 'Login',
    path: '/login',
    component: () => import('@/pages/login/Index.vue'),
    meta: {
      title: '用户登录',
      anonymous: true,
      requireAuth: false
    }
  }
];
```

#### 示例 2: 用户管理页面配置

**文件**: `src/pages/user/index.js`

```javascript
export default [
  {
    name: 'User',
    path: '/users',
    component: () => import('@/pages/user/Index.vue'),
    meta: {
      title: '用户管理',
      requireAuth: true,
      icon: 'fa-solid fa-users'
    }
  }
];
```

#### 示例 3: 多路由配置

**文件**: `src/pages/admin/index.js`

```javascript
export default [
  {
    name: 'AdminDashboard',
    path: '/admin',
    component: () => import('@/pages/admin/Index.vue'),
    meta: {
      title: '管理后台',
      requireAuth: true,
      roles: ['admin']
    }
  },
  {
    name: 'AdminSettings',
    path: '/admin/settings',
    component: () => import('@/pages/admin/Settings.vue'),
    meta: {
      title: '系统设置',
      requireAuth: true,
      roles: ['admin']
    }
  }
];
```

## 配置优先级

1. **index.js 配置文件** (最高优先级)
   - 如果存在 `index.js` 配置文件，将完全使用该配置
   - 忽略约定的自动生成规则

2. **约定自动生成** (默认)
   - 基于文件路径自动生成路由
   - 使用 `route_` 前缀命名

## 排除目录

以下目录不会自动生成路由：

- `server-error` - 服务器错误页面
- `version` - 版本信息页面  
- `micro` - 微前端应用页面
- `index` - 首页 (避免与根路由冲突)
- `404` - 404错误页面

## 404 错误处理

### 功能特性

- **开发友好**: 提供详细的错误信息和创建建议
- **路径提示**: 显示建议的文件创建路径
- **约定说明**: 展示路由命名规则和示例
- **调试信息**: 可展开的调试面板

### 创建页面建议

当访问不存在的路径时，404页面会提供：

1. **具体的文件路径建议**
   ```
   访问: /products/detail
   建议创建: src/pages/products/detail/Index.vue
   ```

2. **路由约定说明**
   - 文件结构与路由路径的对应关系
   - 命名规则示例

## 使用示例

### 创建新页面

1. **使用约定路由**:
   ```bash
   # 创建文件
   mkdir -p src/pages/products
   touch src/pages/products/Index.vue
   
   # 自动生成路由
   # 路径: /products
   # 名称: route_Products
   ```

2. **使用自定义配置**:
   ```bash
   # 创建文件
   mkdir -p src/pages/products
   touch src/pages/products/Index.vue
   touch src/pages/products/index.js
   
   # 在 index.js 中配置自定义路由
   ```

### 路由跳转

```javascript
// 使用路由名跳转
router.push({ name: 'route_Dashboard' });
router.push({ name: 'Login' });

// 使用路径跳转
router.push('/dashboard');
router.push('/login');
```

## 调试和监控

### 路由调试

在浏览器控制台中可以看到路由跳转日志：

```
➡️ route from: { path: '/', ... }
➡️ route to: { path: '/login', ... }
```

### 开发工具

- 访问不存在的路径查看404页面的建议
- 检查浏览器控制台的路由信息
- 使用Vue DevTools查看路由状态

## 最佳实践

1. **优先使用约定**: 对于简单页面，直接使用约定生成的路由
2. **复杂配置使用index.js**: 需要特殊配置时使用自定义配置文件
3. **保持一致性**: 团队内统一路由命名和配置风格
4. **合理使用meta**: 充分利用meta字段存储页面元信息

## 注意事项

- `index.js` 配置文件必须导出数组格式
- 自定义配置会完全覆盖约定生成的路由
- 路由名称在整个应用中必须唯一
- 建议在自定义配置中保持与约定相似的命名风格
