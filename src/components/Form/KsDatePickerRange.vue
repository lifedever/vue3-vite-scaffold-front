<script setup lang="ts">
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { onMounted, reactive, ref } from 'vue';
  import { transDateFormat } from '@/util/common.js';

  const props = defineProps({
    modelValue: {
      type: [String, Number],
    },
    valueFormat: String,
  });

  const data = reactive({
    value: [],
  });

  const emitter = defineEmits(['update:modelValue']);

  const handleChange = () => {
    emitter('update:modelValue', data.value.join(','));
  };

  onMounted(() => {
    if (props.modelValue) {
      data.value = props.modelValue.toString().split(',');
    }
  });
</script>

<template>
  <el-date-picker
    type="daterange"
    style="width: 100%"
    start-placeholder="请选择"
    end-placeholder="请选择"
    v-model="data.value"
    :value-format="valueFormat"
    @change="handleChange"
  />
</template>

<style scoped lang="less">
  .num-title {
    white-space: nowrap;

    &:not(:first-child) {
      margin-left: 10px;
    }
  }
</style>
