<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <el-radio-group
      :disabled="disabled"
      v-bind="config"
      v-model="newValue"
      @change="updateValue($event)"
    >
      <el-radio-button v-for="radio in radios" :label="radio.label">
        {{ radio.title }}
      </el-radio-button>
    </el-radio-group>
  </el-form-item>
</template>

<script setup lang="ts">
  import { computed, ref, watch } from 'vue';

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

  const newValue = ref();

  const rules = computed(() => [
    { required: props.required, message: `请选择${props.label}` },
  ]);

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
