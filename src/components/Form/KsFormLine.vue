<template>
  <el-row v-bind="rowConfig || data.defaultRowConfig">
    <el-col
      v-for="(config, index) in colsConfig || data.defaultColsConfig"
      v-bind="config"
    >
      <slot :name="getSlotName(index)" />
    </el-col>
  </el-row>
</template>
<script setup lang="ts">
  const props = defineProps({
    rowConfig: {
      type: Object,
      default: undefined,
    },
    colsConfig: {
      type: Array,
      default: undefined,
    },
  });

  const data = reactive({
    defaultRowConfig: {
      gutter: 24,
    },
    defaultColsConfig: [
      {
        span: 12,
      },
      {
        span: 12,
      },
    ],
  });

  const getSlotName = index => {
    return `col${index + 1}`;
  };
</script>
