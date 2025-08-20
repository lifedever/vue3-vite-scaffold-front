<template>
  <el-form-item :label="label" :prop="prop">
    <el-switch
      v-bind="config"
      v-model="newValue"
      @change="updateValue($event)"
    />
  </el-form-item>
</template>

<script setup lang="ts">
  import { ref, watch } from 'vue';

  const props = defineProps({
    config: Object,
    label: {
      type: String,
      required: true,
    },
    prop: {
      type: String,
      required: true,
    },
    modelValue: {
      type: Boolean,
      required: false,
    },
  });

  const newValue = ref(false);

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
