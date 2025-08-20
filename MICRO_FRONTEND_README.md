# 微前端集成框架

基于腾讯 wujie 的微前端集成框架，支持主、子应用嵌套的系统结构布局。

## 功能特性

- 🚀 基于腾讯 wujie 微前端框架
- 🎨 现代化的 UI 设计，左右分栏布局
- 🔄 支持简单模式（iframe）和高级模式（wujie）切换
- 📱 响应式设计，适配不同屏幕尺寸
- 🛠 完整的 TypeScript 支持
- 🎯 开箱即用的示例应用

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
- `MicroMainWujie.vue` - 高级模式主内容组件（wujie）

### 配置文件

- `src/utils/wujie.ts` - wujie 配置和工具函数
- `src/router/routes.ts` - 路由配置

### 依赖包

- `wujie-vue3` - 腾讯 wujie 微前端框架
- `@element-plus/icons-vue` - Element Plus 图标库

## 自定义配置

### 添加新的子应用

1. 在 `src/utils/wujie.ts` 中的 `microApps` 数组添加新应用：

```typescript
{
  name: 'new-app',
  url: 'https://your-app-url.com',
  title: '新应用',
  icon: 'el-icon-document'
}
```

2. 在 `MicroLayout.vue` 中的 `menuItems` 添加对应菜单项：

```typescript
{
  id: 'new-app',
  icon: 'el-icon-document',
  title: '新应用',
  path: '/micro/new-app',
  url: 'https://your-app-url.com'
}
```

### 自定义样式

主要样式文件位于各组件的 `<style>` 部分，可以根据需要修改：

- 左侧菜单宽度：修改 `.micro-left` 的 `width` 属性
- 主题色彩：修改相关 CSS 变量
- 布局间距：调整 `padding` 和 `margin` 值

### Wujie 配置

在 `src/utils/wujie.ts` 中可以自定义 wujie 的配置：

```typescript
const commonConfig = {
  exec: true,
  fetch: (url: string, options: any) => window.fetch(url, { ...options, credentials: 'omit' }),
  degrade: false,
  sync: true,
  alive: true,
};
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

## 更多资源

- [wujie 官方文档](https://github.com/Tencent/wujie)
- [Element Plus 文档](https://element-plus.org/)
- [Vue 3 文档](https://cn.vuejs.org/)
