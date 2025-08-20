<script setup lang="ts">
  const props = defineProps({
    size: [Number, String],
    baseClass: {
      type: String,
      default: 'icon-im',
    },
  });
</script>

<template>
  <i :class="[baseClass]" :style="{ fontSize: size + 'px' }"></i>
</template>

<style scoped lang="less"></style>
