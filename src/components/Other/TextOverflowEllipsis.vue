<template>
  <div class="text-overflow-ellipsis">
    <el-tooltip :content="text" placement="top">
      {{ text }}
    </el-tooltip>
  </div>
</template>
<script setup lang="ts">
  const props = defineProps({
    text: String,
  });
</script>
<style>
  .text-overflow-ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
