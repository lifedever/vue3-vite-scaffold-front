<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <el-select
      :placeholder="placeholder"
      :allow-create="allowCreate"
      :clearable="clearable"
      :disabled="disabled"
      :default-first-option="defaultFirstOption"
      style="width: 100%"
      v-model="data.value"
      :multiple="multiple"
      :filterable="filterable"
      :remote="remote"
      :remote-method="data.remoteMethod"
      @change="updateValue($event)"
      remote-show-suffix
    >
      <el-option
        v-for="(item, index) in data.options"
        :label="item[fieldProp.label]"
        :value="item[fieldProp.value]"
        :key="item[fieldProp.value] || index"
      />
    </el-select>
    <div v-if="helpText" class="help-text">{{ helpText }}</div>
  </el-form-item>
</template>

<script setup lang="ts">
  import { get } from '@/core/request';
  import { onMounted, reactive, watch } from 'vue';

  const props = defineProps({
    label: {
      type: String,
      required: true,
    },
    placeholder: String,
    helpText: String,
    prop: {
      type: String,
      required: true,
    },
    multiple: {
      type: Boolean,
      default: false,
    },
    filterable: {
      type: Boolean,
      default: false,
    },
    remote: {
      type: Boolean,
      default: false,
    },
    defaultFirstOption: {
      type: Boolean,
    },
    clearable: {
      type: Boolean,
      default: true,
    },
    options: {
      type: [Array, Object],
      default: [],
    },
    allowCreate: Boolean,
    fieldProp: {
      type: Object,
      default() {
        return {
          label: 'label',
          value: 'value',
        };
      },
    },
    url: String,
    required: Boolean,
    disabled: Boolean,
    modelValue: {
      type: [Object, String, Number],
      required: false,
    },
  });

  const data = reactive({
    value: props.multiple ? [] : undefined,
    options: [],
    remoteMethod: undefined,
  });

  const filterMethod = query => {
    if (!query) {
      data.options = [];
    } else {
      get(props.url, {
        params: {
          keyword: query,
        },
      }).then(result => {
        if (Array.isArray(result)) {
          data.options = result;
        } else {
          data.options = result.content;
        }
      });
    }
  };

  const rules = [{ required: props.required, message: `请输入${props.label}` }];

  const emitter = defineEmits(['update:modelValue', 'change']);
  const updateValue = value => {
    emitter('update:modelValue', value);
    emitter('change', value);
  };

  watch(
    () => props.modelValue,
    value => {
      data.value = value || (props.multiple ? [] : undefined);
    },
    {
      immediate: true,
    }
  );

  const initOptions = () => {
    data.options = props.options;
    if (props.url && !props.remote) {
      get(props.url).then(items => {
        data.options = items;
      });
    }
    if (props.remote && props.url) {
      data.remoteMethod = filterMethod;
    }
  };

  watch(
    () => props.options,
    () => {
      initOptions();
    }
  );

  onMounted(() => {
    initOptions();
  });
</script>

<style scoped lang="less"></style>
