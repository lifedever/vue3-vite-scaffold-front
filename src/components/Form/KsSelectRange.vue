<script setup lang="ts">
  import {onMounted, reactive} from 'vue';

  const props = defineProps({
    modelValue: {
      type: [String, Number],
    },
    options: Array,
  });

  const data = reactive({
    value: []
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
  <el-select
    @change="handleChange"
    style="width: 100%"
    v-model="data.value"
    placeholder="请选择"
    :multiple="true"
  >
    <el-option
      v-for="opt in options"
      :label="opt"
      :value="opt"
    >
      {{ opt }}
    </el-option>
  </el-select>
</template>
