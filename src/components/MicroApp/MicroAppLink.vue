<script setup lang="ts">
import { computed } from 'vue';
import { createMicroAppLinkHandler } from '@/composables/useMicroAppRouter';

interface Props {
  /** 目标路径 */
  to: string;
  /** 查询参数 */
  query?: Record<string, string>;
  /** 是否替换当前历史记录 */
  replace?: boolean;
  /** 自定义类名 */
  class?: string;
  /** 激活状态类名 */
  activeClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  replace: false,
  class: '',
  activeClass: 'micro-app-link-active',
});

// 创建链接处理器
const { handleClick, isActive } = createMicroAppLinkHandler(props);

// 计算href属性
const href = computed(() => {
  const queryString = props.query ? '?' + new URLSearchParams(props.query).toString() : '';
  return props.to + queryString;
});

// 计算链接类名
const linkClass = computed(() => {
  const classes = [props.class];
  if (isActive.value && props.activeClass) {
    classes.push(props.activeClass);
  }
  return classes.filter(Boolean).join(' ');
});
</script>

<template>

  <a
    :href="href"
    :class="linkClass"
    @click="handleClick"
  >
    <slot />
  </a>
</template>

<style scoped>

.micro-app-link-active {
  color: #409EFF;
  font-weight: bold;
}
</style>
