<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <el-input
      :type="type"
      :disabled="disabled"
      :autosize="{ minRows: 2 }"
      v-model="data.value"
      :placeholder="placeholder || `请输入${label}`"
      @input="updateValue"
      @blur="handleBlur"
      :show-password="showPassword"
      :maxlength="maxLength"
    />
    <slot></slot>
    <div v-if="helpText" class="help-text">{{ helpText }}</div>
  </el-form-item>
</template>

<script setup lang="ts">
  import { checkMail, checkMobile } from '@/utils/common/validator';
  import { computed, onMounted, reactive, watch } from 'vue';

  const props = defineProps({
    maxLength: {
      type: Number,
      default: 500,
    },
    type: {
      required: false,
      default: 'text',
    },
    helpText: String,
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
    showPassword: Boolean,
    /**
     * 邮箱校验
     */
    mail: Boolean,
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    modelValue: [String, Number],
    required: Boolean,
    placeholder: String,
  });

  const data = reactive({
    value: undefined,
  });

  const rules = computed(() => {
    const rules = [
      { required: props.required, message: `请输入${props.label}` },
    ];
    if (props.mobile && data.value) {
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
    if (props.mail && data.value) {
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

  const emitter = defineEmits(['update:modelValue', 'change', 'blur']);
  const updateValue = () => {
    emitter('update:modelValue', data.value);
    emitter('change', data.value);
  };

  const handleBlur = e => {
    emitter('blur', data.value);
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
  });
</script>

<style scoped lang="less">
  .help-text {
    color: var(--text-color-grey);
  }
</style>
