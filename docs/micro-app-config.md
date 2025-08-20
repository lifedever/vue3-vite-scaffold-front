# 微应用配置说明

## 概述

项目已经简化了微应用配置逻辑，将原来分散在 `wujie.ts` 和 `menu/config.ts` 中的配置合并到统一的菜单配置文件中。

## 配置文件位置

- **主配置文件**: `src/config/micro/menu/config.ts`
- **类型定义**: `src/config/micro/menu/types.ts`
- **工具函数**: `src/utils/microAppUtils.ts`

## 配置结构

### 微应用菜单配置

```typescript
export const microAppMenus: MenuItem[] = [
  {
    id: 'app-id',                    // 应用唯一标识
    title: '应用标题',                // 显示名称
    icon: 'fa-solid fa-icon',        // FontAwesome图标
    path: '/micro/app-path',         // 路由路径
    url: 'https://app-url.com',      // 应用URL
    meta: {
      isMicroApp: true,              // 标识为微应用
      order: 1,                      // 排序权重
      description: '应用描述',        // 应用说明
      requireAuth: false,            // 是否需要认证
      wujieConfig: {                 // Wujie配置
        exec: true,                  // 是否执行JS
        fetch: true,                 // 是否劫持fetch
        sync: true,                  // 是否同步路由
        alive: true,                 // 是否保活
        degrade: false,              // 是否降级到iframe
      },
      params: {                      // 传递给子应用的参数
        theme: 'light',
        lang: 'zh-CN',
      },
    },
  },
];
```

## Wujie配置详解

### 配置参数说明

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `exec` | boolean | true | 是否执行子应用的JavaScript代码 |
| `fetch` | boolean | true | 是否劫持子应用的fetch请求 |
| `sync` | boolean | true | 是否同步子应用的路由 |
| `alive` | boolean | true | 是否保活子应用（切换时不销毁） |
| `degrade` | boolean | false | 是否降级到iframe模式 |
| `customFetch` | function | - | 自定义fetch函数 |

### 推荐配置

#### 1. 标准Web应用
```typescript
wujieConfig: {
  exec: true,
  fetch: true,
  sync: true,
  alive: true,
  degrade: false,
}
```

#### 2. 静态文档站点
```typescript
wujieConfig: {
  exec: false,     // 不需要执行复杂JS
  fetch: true,
  sync: false,     // 不同步路由
  alive: false,    // 不保活，节省内存
  degrade: true,   // 允许降级
}
```

#### 3. 第三方网站（可能有限制）
```typescript
wujieConfig: {
  exec: false,
  fetch: true,
  sync: false,
  alive: false,
  degrade: true,   // 优先降级到iframe
}
```

## 常见问题及解决方案

### 1. 应用加载失败

**问题**: 出现 "Cannot read properties of undefined (reading 'replace')" 错误

**原因**: 
- 目标网站不允许被iframe嵌入
- 网站使用了X-Frame-Options或CSP策略
- 网络连接问题

**解决方案**:
```typescript
// 设置降级配置
wujieConfig: {
  degrade: true,  // 允许降级到iframe
  exec: false,    // 不执行JS，减少错误
}
```

### 2. 跨域问题

**问题**: 无法访问子应用内容

**解决方案**:
```typescript
// 使用自定义fetch
wujieConfig: {
  customFetch: (url, options) => {
    return fetch(url, {
      ...options,
      mode: 'cors',
      credentials: 'omit'
    });
  }
}
```

### 3. 性能优化

**建议**:
- 对于不常用的应用，设置 `alive: false`
- 对于静态内容，设置 `exec: false`
- 对于第三方网站，优先使用 `degrade: true`

## 错误处理策略

系统会根据配置自动选择错误处理策略：

- **retry**: 显示重试按钮
- **degrade**: 自动降级到iframe模式
- **ignore**: 忽略错误，静默处理

## 添加新的微应用

1. 在 `microAppMenus` 数组中添加配置
2. 根据应用特性选择合适的 `wujieConfig`
3. 测试加载效果，必要时调整配置
4. 添加适当的错误处理

## 注意事项

1. **URL选择**: 优先选择支持嵌入的网站
2. **配置测试**: 新增应用后务必测试各种配置组合
3. **性能监控**: 注意监控内存使用情况，合理设置 `alive` 参数
4. **用户体验**: 为可能失败的应用提供降级方案

## 工具函数

项目提供了便捷的工具函数：

```typescript
import { 
  getMicroAppConfig,
  getWujieConfig,
  isAppEmbeddable,
  getErrorHandlingStrategy 
} from '@/utils/microAppUtils';

// 获取应用配置
const config = getMicroAppConfig('app-id');

// 获取Wujie配置
const wujieConfig = getWujieConfig('app-id');

// 检查是否支持嵌入
const embeddable = isAppEmbeddable('app-id');
```
