<script setup lang="ts">
  import { computed } from 'vue';

  interface Props {
    offsetTop?: number | string;
    inner?: boolean;
  }

  const props = withDefaults(defineProps<Props>(), {
    offsetTop: 0,
    inner: false,
  });

  const style = computed(() => {
    return {
      paddingTop: `calc(50vh - ${props.offsetTop}px)`,
    };
  });
</script>

<template>
  <div
    :class="[
      'vertical-center-block',
      inner ? 'vertical-center-block--inner' : '',
    ]"
    :style="style"
  >
    <slot></slot>
  </div>
</template>

<style scoped lang="less">
  .vertical-center-block {
  }
</style>
