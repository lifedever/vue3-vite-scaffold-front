<template>
  <el-form-item :label="label">
    {{ data.value }}
  </el-form-item>
</template>

<script setup lang="ts">
  import { onMounted, reactive, watch } from 'vue';

  const props = defineProps({
    label: {
      type: String,
      required: true,
    },
    modelValue: [String, Number],
  });

  const data = reactive({
    value: undefined,
  });

  watch(
    () => props.modelValue,
    value => {
      data.value = value;
    },
    {
      immediate: true,
    }
  );
  onMounted(() => {
    data.value = props.modelValue;
  });
</script>

<style scoped lang="less"></style>
