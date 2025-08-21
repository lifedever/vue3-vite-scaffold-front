<script setup lang="ts">
  // @ts-ignore
  import TextBlock from './TextBlock.vue';

  const emits = defineEmits<{
    search: [];
  }>();

  const handleSearch = () => {
    emits('search');
  };
</script>

<template>
  <text-block>
    <slot></slot>
    <el-button type="primary" class="mar-left-xs" @click="handleSearch">
      搜索
    </el-button>
  </text-block>
</template>

<style scoped lang="less"></style>
