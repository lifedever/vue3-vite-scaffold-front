<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <template v-slot:label v-if="$slots.label">
      <slot name="label"></slot>
    </template>
    <slot></slot>
  </el-form-item>
</template>

<script setup lang="ts">
  import { computed, reactive } from 'vue';

  const props = defineProps({
    label: {
      type: String,
      required: true,
    },
    prop: {
      type: String,
      required: false,
    },
    required: Boolean,
  });

  const data = reactive({
    value: undefined,
  });

  const rules = computed(() => [
    { required: props.required, message: `请选择${props.label}` },
  ]);
</script>

<style scoped lang="less"></style>
