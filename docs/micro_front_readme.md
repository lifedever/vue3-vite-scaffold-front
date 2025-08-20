# Vue3 微前端框架脚手架

基于 Vue3 + TypeScript + Vite + 腾讯 wujie 的微前端集成框架，采用"约定大于配置"的设计理念，提供开箱即用的微前端解决方案。

## 🚀 核心特性

### 微前端能力
- 🏗️ 基于原生 iframe 微前端框架
- 🔄 支持相对路径组件加载和外部URL iframe加载
- 📡 主子应用参数传递和状态共享
- 💾 页面刷新状态保持
- 🎯 开箱即用的示例应用

### 约定大于配置
- 📁 自动路由生成（支持递归子目录）
- 🎨 统一的菜单配置系统（支持 FontAwesome 图标）
- 🔧 全局配置管理
- 📋 开发工具集成
- 🎭 主题和国际化支持

### 现代化技术栈
- ⚡ Vue 3 + TypeScript + Vite
- 🎨 Element Plus UI 组件库
- 📱 响应式设计，适配不同屏幕尺寸
- 🛠 完整的 TypeScript 支持
- 🔍 开发调试工具

## 页面布局

整个布局采用 left + right 的布局方式：

### Left 区域（宽度约 80px）
- **上层：Logo 区域** - 显示应用图标和名称
- **下层：菜单区域** - 垂直菜单导航，支持图标和文字

### Right 区域（占满剩余空间）
- **上层：Header 区域** - 包含当前应用标题、模式切换、用户操作
- **下层：Main 区域** - 子应用嵌入区域，支持 wujie 和 iframe 两种模式

## 快速开始

### 1. 访问应用

启动开发服务器后，访问以下地址：

- 主页：http://localhost:3001/
- 微前端应用：http://localhost:3001/micro

### 2. 使用说明

1. **菜单导航**：点击左侧菜单切换不同的子应用
2. **模式切换**：在 Header 区域可以切换简单模式和高级模式
   - 简单模式：使用 iframe 嵌入外部应用
   - 高级模式：使用 wujie 微前端框架，支持更多高级功能
3. **用户操作**：点击右上角头像可以访问个人中心和退出系统

## 技术架构

### 核心组件

- `MicroLayout.vue` - 主布局组件
- `MicroLogo.vue` - Logo 组件
- `MicroMenu.vue` - 菜单组件
- `MicroHeader.vue` - 头部组件
- `MicroMain.vue` - 简单模式主内容组件（iframe）
- `MicroMainIframe.vue` - 微应用主内容组件（iframe）

### 配置文件

- `src/config/micro/menu/` - 微应用菜单配置
- `src/router/routes.ts` - 路由配置

### 依赖包

- 原生 iframe - 浏览器原生微前端支持
- `@element-plus/icons-vue` - Element Plus 图标库

## 自定义配置

### 添加新的子应用

在 `src/config/micro/menu/config.ts` 中的 `allMenus` 数组添加新应用：

```typescript
{
  id: 'new-app',
  title: '新应用',
  icon: 'fa-solid fa-document',
  path: '/micro/new-app',
  url: 'https://your-app-url.com', // 外部URL使用iframe
  // url: '/local-component', // 相对路径加载本地组件
  meta: {
    isMicroApp: true,
    description: '新的微应用',
    requireAuth: false,
    hidden: false,
    iframeConfig: {
      sandbox: 'allow-same-origin allow-scripts allow-forms',
      allowFullscreen: true,
    },
    params: {
      theme: 'light',
      lang: 'zh-CN',
    },
  },
}
```

### 自定义样式

主要样式文件位于各组件的 `<style>` 部分，可以根据需要修改：

- 左侧菜单宽度：修改 `.micro-left` 的 `width` 属性
- 主题色彩：修改相关 CSS 变量
- 布局间距：调整 `padding` 和 `margin` 值

### iframe 配置

在菜单配置中可以自定义 iframe 的配置：

```typescript
iframeConfig: {
  sandbox: 'allow-same-origin allow-scripts allow-forms allow-popups',
  allowFullscreen: true,
}
```

## 示例应用

框架预置了三个示例应用：

1. **仪表盘** - 百度首页（演示外部网站嵌入）
2. **系统管理** - Element Plus 官网（演示组件库文档）
3. **用户管理** - Vue.js 官网（演示技术文档）

## 注意事项

1. **跨域问题**：某些外部网站可能不允许被嵌入，会出现跨域错误
2. **HTTPS 要求**：部分网站要求 HTTPS 协议才能正常嵌入
3. **性能考虑**：建议根据实际需求选择合适的模式
4. **浏览器兼容性**：wujie 需要现代浏览器支持

## 开发建议

1. 开发环境建议使用简单模式进行快速调试
2. 生产环境可以根据需求选择合适的模式
3. 建议为每个子应用配置独立的错误处理
4. 可以根据业务需求扩展更多的布局组件

## 🎯 约定大于配置详解

### 自动路由生成

框架会自动扫描 `src/pages` 目录下的 `Index.vue` 文件，生成对应的路由：

```
src/pages/dashboard/Index.vue     → /pages/dashboard
src/pages/user/Index.vue          → /pages/user
src/pages/user/profile/Index.vue  → /pages/user/profile
src/pages/user/settings/Index.vue → /pages/user/settings
```

### 菜单配置系统

在 `src/menu/config.ts` 中配置菜单，支持 FontAwesome 图标：

```typescript
import { faTachometerAlt } from '@fortawesome/free-solid-svg-icons';

export const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    title: '仪表盘',
    icon: faTachometerAlt,
    path: '/micro/dashboard',
    url: 'https://example.com',
    meta: {
      isMicroApp: true,
      requireAuth: true,
      params: { theme: 'light' }
    }
  }
];
```

### 参数传递机制

主应用可以向子应用传递参数：

```typescript
// 设置全局参数
setGlobalParams({
  token: 'your-token',
  userId: '123',
  theme: 'light'
});

// 设置应用特定参数
setAppParams('dashboard', {
  module: 'dashboard',
  customData: 'value'
});
```

### 状态保持

框架自动保存和恢复：
- 当前激活的应用
- 应用的URL状态
- 滚动位置
- 表单数据

## 🛠️ 开发指南

### 创建新页面

1. 在 `src/pages` 下创建目录
2. 添加 `Index.vue` 文件
3. 路由自动生成，无需手动配置

### 添加微应用

1. 在 `src/menu/config.ts` 中添加菜单项
2. 设置 `meta.isMicroApp: true`
3. 配置 `url` 和 `params`

### 自定义配置

在 `src/config/index.ts` 中修改全局配置：

```typescript
const config = {
  microApp: {
    enabled: true,
    defaultAdvancedMode: false,
    timeout: 30000
  },
  router: {
    autoRoutes: true,
    routePrefix: '/pages',
    excludeDirs: ['login', 'micro']
  }
};
```

## 🔧 API 参考

### 菜单系统

```typescript
import { useMenu } from '@/menu';

const {
  activeMenuId,
  activeMenu,
  filteredMenus,
  setActiveMenu,
  getMenuParams
} = useMenu();
```

### 参数管理

```typescript
import {
  setGlobalParams,
  getGlobalParams,
  setAppParams,
  getAppParams
} from '@/utils/microAppParams';
```

### 状态管理

```typescript
import {
  setActiveApp,
  getActiveApp,
  setAppUrl,
  getAppUrl
} from '@/utils/microAppState';
```

### 认证系统

```typescript
import { useAuth } from '@/utils/auth';

const {
  isAuthenticated,
  currentUser,
  login,
  logout
} = useAuth();
```

## 📚 更多资源

- [wujie 官方文档](https://github.com/Tencent/wujie)
- [Element Plus 文档](https://element-plus.org/)
- [Vue 3 文档](https://cn.vuejs.org/)
- [FontAwesome 图标库](https://fontawesome.com/icons)
- [TypeScript 文档](https://www.typescriptlang.org/)
