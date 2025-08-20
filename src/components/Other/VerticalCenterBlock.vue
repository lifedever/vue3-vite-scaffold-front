<script setup lang="ts">
  import { computed } from 'vue';

  const props = defineProps({
    offsetTop: {
      type: [Number, String],
      default: 0,
    },
    inner: {
      type: Boolean,
      default: false,
    },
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
