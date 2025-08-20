<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <el-tree-select
      :check-strictly="true"
      default-expand-all
      auto-expand-parent
      node-key="id"
      :props="propConfig"
      :clearable="clearable"
      :disabled="disabled"
      style="width: 100%"
      :data="data.items"
      v-model="data.value"
      @change="updateValue"
    ></el-tree-select>
  </el-form-item>
</template>

<script setup lang="ts">
  import { get } from '@/core/request';
  import { onMounted, reactive, watch } from 'vue';

  const props = defineProps({
    url: {
      type: String,
    },
    propConfig: {
      type: Object,
      default() {
        return {
          label: 'name',
          children: 'children',
        };
      },
    },
    label: {
      type: String,
      required: true,
    },
    prop: {
      type: String,
      required: true,
    },
    multiple: {
      type: Boolean,
      default: false,
    },
    clearable: {
      type: Boolean,
      default: true,
    },
    required: Boolean,
    disabled: Boolean,
    modelValue: {
      type: [Object, String, Number],
      required: false,
    },
  });

  const data = reactive({
    value: undefined,
    items: [],
  });

  const rules = [{ required: props.required, message: `请输入${props.label}` }];

  const emitter = defineEmits(['update:modelValue', 'change']);
  const updateValue = value => {
    emitter('update:modelValue', value);
    emitter('change', value);
  };

  const findAll = () => {
    if (props.url) {
      get(props.url).then(items => {
        data.items = items;
      });
    } else {
      console.warn('[KsFormItemTreeSelect] 请设置URL');
    }
  };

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
    findAll();
  });
</script>

<style scoped lang="less"></style>
