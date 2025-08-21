<script setup lang="ts">
  interface Props {
    size?: number | string;
    baseClass?: string;
  }

  withDefaults(defineProps<Props>(), {
    size: 16,
    baseClass: 'icon-im',
  });
</script>

<template>
  <i :class="[baseClass]" :style="{ fontSize: size + 'px' }"></i>
</template>

<style scoped lang="less"></style>
