<script setup lang="ts">
  import { reactive } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { Search } from '@element-plus/icons-vue';

  const data = reactive({
    query: {},
  });

  const emitter = defineEmits(['search']);
  const handleSearch = () => {
    emitter('search');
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
