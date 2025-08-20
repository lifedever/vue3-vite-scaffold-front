# Vue3 + TypeScript + Vite 前端脚手架

一个基于 Vue3、TypeScript、Vite、Element Plus 的现代化前端脚手架项目。

## 🚀 特性

- ⚡️ **Vite** - 极速的构建工具
- 🖖 **Vue 3** - 渐进式 JavaScript 框架
- 🔥 **TypeScript** - 类型安全的 JavaScript
- 🎨 **Element Plus** - 基于 Vue 3 的组件库
- 📦 **Pinia** - 新一代状态管理
- 🛣️ **Vue Router 4** - 官方路由管理器
- 📱 **响应式设计** - 移动端友好
- 🔧 **开箱即用** - 预配置的开发环境

## 📦 技术栈

- **框架**: Vue 3.4+
- **语言**: TypeScript 5+
- **构建工具**: Vite 5+
- **UI 组件库**: Element Plus 2+
- **状态管理**: Pinia 2+
- **路由**: Vue Router 4+
- **HTTP 客户端**: Axios
- **工具库**: Lodash, Day.js, VueUse
- **样式**: Less/Sass

## 🛠️ 开发

### 环境要求

- Node.js >= 16
- npm >= 8 或 yarn >= 1.22

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

### 构建生产版本

```bash
npm run build
# 或
yarn build
```

### 预览生产构建

```bash
npm run preview
# 或
yarn preview
```

### 类型检查

```bash
npm run type-check
# 或
yarn type-check
```

## 📁 项目结构

```
src/
├── api/                 # API 接口
├── assets/             # 静态资源
├── components/         # 通用组件
├── core/              # 核心配置
├── directive/         # 自定义指令
├── pages/             # 页面组件
├── router/            # 路由配置
├── store/             # 状态管理
├── types/             # 类型定义
├── utils/             # 工具函数
├── App.vue            # 根组件
└── main.ts            # 入口文件
```

## 🔧 配置

### 环境变量

项目支持多环境配置，通过 `.env` 文件管理：

- `.env` - 通用配置
- `.env.development` - 开发环境
- `.env.production` - 生产环境

### 代理配置

开发环境下的 API 代理配置在 `vite.config.ts` 中：

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
    },
  },
},
```

## 📝 使用说明

### 添加新页面

1. 在 `src/pages` 下创建页面组件
2. 在 `src/router/routes.ts` 中添加路由配置

### 添加新的 API

1. 在 `src/api` 下创建或编辑 API 文件
2. 使用封装好的 `get`、`post` 等方法

### 状态管理

使用 Pinia 进行状态管理，示例：

```typescript
import { defineStore } from 'pinia';

export const useExampleStore = defineStore('example', {
  state: () => ({
    data: null,
  }),
  actions: {
    async fetchData() {
      // 异步操作
    },
  },
});
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

[MIT](LICENSE)
