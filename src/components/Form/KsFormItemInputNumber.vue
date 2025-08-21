<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <el-input-number
      v-model="data.value"
      :step="step"
      :style="{ width: width + 'px' }"
      :max="max"
      :min="min"
      :step-strictly="stepStrictly"
      :disabled="disabled"
      :placeholder="placeholder || `请输入${label}`"
      @change="updateValue"
    />
    <slot></slot>
  </el-form-item>
</template>

<script setup lang="ts">
  import { checkMail, checkMobile } from '@/utils/common/validator';
  import { computed, reactive, watch } from 'vue';

  const props = defineProps({
    step: {
      type: Number,
      required: false,
      default: 1,
    },
    label: {
      type: String,
      required: true,
    },
    prop: {
      type: String,
      required: true,
    },
    /**
     * 手机号校验
     */
    mobile: Boolean,
    /**
     * 邮箱校验
     */
    mail: Boolean,
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    modelValue: Number,
    required: Boolean,
    placeholder: String,
    stepStrictly: {
      type: Boolean,
      required: false,
      default: false,
    },
    min: Number,
    max: Number,
    width: {
      type: Number,
      default: 200,
    },
  });

  const data = reactive({
    value: undefined,
  });

  const rules = computed(() => {
    const rules = [
      { required: props.required, message: `请输入${props.label}` },
    ];
    if (props.mobile) {
      rules.push({
        trigger: 'blur',
        validator: (rule, value, callback) => {
          if (checkMobile(value)) {
            callback();
          } else {
            callback(new Error('请输入正确的手机号'));
          }
        },
      });
    }
    if (props.mail) {
      rules.push({
        trigger: 'blur',
        validator: (rule, value, callback) => {
          if (checkMail(value)) {
            callback();
          } else {
            callback(new Error('请输入正确的邮箱'));
          }
        },
      });
    }

    return rules;
  });

  const emitter = defineEmits(['update:modelValue', 'change']);
  const updateValue = () => {
    emitter('update:modelValue', data.value);
    emitter('change', data.value);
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
</script>

<style scoped lang="less"></style>
