<script setup lang="ts">
  import { computed, onMounted, reactive, ref, watch } from 'vue';

  const props = defineProps({
    items: Array,
    modelValue: String,
    fieldProp: {
      type: Object,
      default() {
        return {
          label: 'label',
          value: 'value',
        };
      },
    },
  });

  const data = reactive({
    value: undefined,
    items: [],
  });

  const emitter = defineEmits(['update:modelValue']);
  const handleChange = e => {
    emitter('update:modelValue', e);
  };

  const initValue = () => {
    data.items = props.items.map(o => ({
      label: o[props.fieldProp.label],
      value: o[props.fieldProp.value],
    }));

    if (!!data.items.find(o => o.value === props.modelValue)) {
      data.value = props.modelValue;
    } else {
      //handleChange(undefined);
    }
  };

  watch(
    () => props.items,
    newValue => {
      initValue();
    },
    {
      immediate: true,
      deep: true,
    }
  );

  onMounted(() => {});
</script>

<template>
  <el-select v-model="data.value" @change="handleChange">
    <el-option
      v-for="opt in data.items"
      :label="opt.label"
      :value="opt.value"
    ></el-option>
  </el-select>
</template>

<style scoped lang="less"></style>
