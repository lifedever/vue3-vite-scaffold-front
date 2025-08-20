<script setup lang="ts">
  const props = defineProps({
    width: [String, Number],
    label: String,
    prop: String,
    trueText: {
      type: String,
      default: '是',
    },
    falseText: {
      type: String,
      default: '否',
    },
  });
</script>

<template>
  <el-table-column
    :width="width"
    :label="label"
    :prop="prop"
  >
    <template v-slot="{ row }">
      <el-tag type="success" v-if="row[prop]">{{ trueText }}</el-tag>
      <el-tag type="warning" v-else>{{ falseText }}</el-tag>
    </template>
  </el-table-column>
</template>

<style scoped lang="less"></style>
