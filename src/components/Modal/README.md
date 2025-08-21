# Modal 组件优化说明

> **已简化为单实例模式** - 去掉了多实例支持，保持简洁高效的设计

## 主要改进

### 1. TypeScript 类型优化
- 更严格的类型定义
- 支持异步组件和同步组件
- 更好的类型推断和错误提示
- 完全继承 Element Plus Dialog 的所有属性

### 2. 简洁的单实例设计
- 保持简单的单模态框模式
- 避免复杂的多实例管理
- 更直观的 API 设计

### 3. 错误处理
- 添加了完整的错误处理机制
- 异步操作的错误捕获
- 更好的调试信息

### 4. API 增强
- 简洁直观的 API 设计
- 支持异步 ok/cancel 回调
- 更好的组件预处理

## 使用方式

### 基础用法

```typescript
import { useModal } from '@/components/Modal';

const modal = useModal();

// 打开模态框
modal.open({
  component: () => import('./MyComponent.vue'),
  props: { data: someData },
  modal: {
    title: '标题',
    width: '600px',
    // 支持所有 Element Plus Dialog 属性
    draggable: true,
    closeOnClickModal: false,
    closeOnPressEscape: true,
    showClose: true,
    beforeClose: (done) => {
      // 自定义关闭前的处理
      done();
    }
  },
  footer: true,
  ok: async (comRef) => {
    // 处理确定逻辑
    const result = await comRef?.validate?.();
    if (result) {
      modal.close();
    }
  },
  cancel: () => {
    // 处理取消逻辑
    modal.close();
  },
});

// 更新模态框
modal.update({
  props: { newData: updatedData },
});

// 关闭模态框
modal.close();
```

### 便捷用法

```typescript
import { modal } from '@/components/Modal';

// 快速打开模态框
modal.open({
  component: () => import('./MyComponent.vue'),
  props: { data: someData },
  modal: { title: '标题', width: '600px' },
  footer: true,
  ok: (comRef) => {
    // 处理确定逻辑
    modal.close();
  }
});
```

## 组件内部使用

如果你的组件需要暴露数据给模态框的确定按钮：

```vue
<script setup lang="ts">
import { ref } from 'vue';

const formData = ref({
  name: '',
  email: '',
});

// 暴露给父级调用
const getData = () => {
  return formData.value;
};

const validate = () => {
  return formData.value.name && formData.value.email;
};

// 暴露方法
defineExpose({
  getData,
  validate,
});
</script>
```

## 性能优化

1. **组件懒加载**: 使用动态导入减少初始包大小
2. **简洁状态管理**: 单实例模式避免复杂的状态管理开销
3. **内存管理**: 自动清理模态框状态
4. **动画优化**: Element Plus 原生动画支持

## 向后兼容

现有的 `useModal` 调用方式仍然支持，但建议迁移到新的 API 以获得更好的体验。

## 注意事项

1. 路由切换时会自动关闭模态框
2. 组件卸载时会自动清理事件监听器
3. 建议使用导出的 `modal` 实例而不是每次都调用 `useModal()`
4. 异步操作记得添加适当的错误处理
5. 单实例模式意味着同时只能显示一个模态框
