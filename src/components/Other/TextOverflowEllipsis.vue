<script setup lang="ts">
  interface Props {
    text: string;
  }
  defineProps<Props>();
</script>

<template>
  <div class="text-overflow-ellipsis">
    <el-tooltip :content="text" placement="top">
      {{ text }}
    </el-tooltip>
  </div>
</template>

<style>
  .text-overflow-ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
