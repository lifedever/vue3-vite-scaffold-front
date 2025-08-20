<script setup lang="ts">
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { onMounted, reactive, ref } from 'vue';

  const props = defineProps({
    modelValue: {
      type: [String, Number],
    },
    precision: Number,
  });

  const data = reactive({
    min: undefined,
    max: undefined,
  });

  const emitter = defineEmits(['update:modelValue']);

  const handleChange = () => {
    const val = (data.min || '') + ',' + (data.max || '');
    emitter('update:modelValue', val);
  };

  onMounted(() => {
    if (props.modelValue) {
      const arr = props.modelValue.toString().split(',');
      data.min = Number(arr[0]);
      if (arr.length > 1) {
        data.max = Number(arr[1]);
      }
    }
  });
</script>

<template>
  <text-block>
    <div class="num-title">最小值：</div>
    <el-input-number
      :precision="precision"
      v-model="data.min"
      type="number"
      placeholder="请输入"
      @change="handleChange"
    />
    <div class="num-title">最大值：</div>
    <el-input-number
      :precision="precision"
      v-model="data.max"
      type="number"
      placeholder="请输入"
      @change="handleChange"
    />
  </text-block>
</template>

<style scoped lang="less">
  .num-title {
    white-space: nowrap;

    &:not(:first-child) {
      margin-left: 10px;
    }
  }
</style>
