<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <el-radio-group
      :disabled="disabled"
      v-bind="config"
      :model-value="modelValue"
      @change="updateValue($event)"
    >
      <el-radio v-for="radio in radios" :value="radio.value">
        {{ radio.title || radio.label }}
      </el-radio>
    </el-radio-group>
  </el-form-item>
</template>

<script setup lang="ts">
  import { computed } from 'vue';

  const props = defineProps({
    config: Object,
    radios: Array,
    label: {
      type: String,
      required: true,
    },
    prop: {
      type: String,
      required: true,
    },
    modelValue: {
      type: [String, Number, Boolean],
      required: false,
    },
    required: Boolean,
    disabled: Boolean,
  });

  const rules = computed(() => [
    { required: props.required, message: `请选择${props.label}` },
  ]);

  const emitter = defineEmits(['update:modelValue']);
  const updateValue = value => {
    emitter('update:modelValue', value);
  };
</script>

<style scoped lang="less"></style>
