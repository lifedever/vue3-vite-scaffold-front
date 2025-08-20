<script setup lang="ts">
  const props = defineProps({
    width: [String, Number],
    label: String,
    prop: String,
    showOverflowTooltip: {
      type: Boolean,
      default: true,
    },
  });
</script>

<template>
  <el-table-column
    :width="width"
    :show-overflow-tooltip="showOverflowTooltip"
    :label="label"
    :prop="prop"
  >
    <template v-slot="{ row }">
      <span v-if="row[prop]">
        {{ JSON.stringify(row[prop]) }}
      </span>
    </template>
  </el-table-column>
</template>

<style scoped lang="less"></style>
