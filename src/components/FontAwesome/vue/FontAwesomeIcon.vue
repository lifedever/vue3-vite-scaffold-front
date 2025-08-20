<script setup lang="ts">
  import '../css/all.min.css';

  const props = defineProps({
    icon: [String, Array],
  });
</script>

<template>
  <i :class="icon"></i>
</template>

<style scoped lang="less"></style>
