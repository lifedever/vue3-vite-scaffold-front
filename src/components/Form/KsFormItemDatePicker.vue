<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <el-date-picker
      v-bind="config"
      v-model="newValue"
      :type="type"
      :disabled="disabled"
      :placeholder="placeholder || `请输入${label}`"
      @change="updateValue($event)"
      :format="format"
      :value-format="valueFormat"
    />
  </el-form-item>
</template>

<script setup lang="ts">
  import { computed, ref, watch } from 'vue';

  const props = defineProps({
    config: Object,
    valueFormat: {
      type: String,
      default: 'YYYY-MM-DD',
    },
    format: {
      type: String,
      default: 'YYYY-MM-DD',
    },
    type: {
      type: String,
      default: 'date',
    },
    label: {
      type: String,
      required: true,
    },
    prop: {
      type: String,
      required: true,
    },
    modelValue: {
      type: [Date, Array, String],
      required: false,
    },
    disabled: Boolean,
    required: Boolean,
    placeholder: String,
  });

  const newValue = ref(false);
  const rules = computed(() => {
    const rules = [
      { required: props.required, message: `请选择${props.label}` },
    ];
    return rules;
  });
  const emitter = defineEmits(['update:modelValue']);
  const updateValue = value => {
    emitter('update:modelValue', value);
  };

  watch(
    () => props.modelValue,
    value => {
      newValue.value = value;
    },
    {
      immediate: true,
    }
  );
</script>

<style scoped lang="less"></style>
