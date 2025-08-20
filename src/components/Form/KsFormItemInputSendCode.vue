<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <el-input
      :type="type"
      :disabled="disabled"
      :autosize="{ minRows: 2, maxRows: 10 }"
      v-model="data.value"
      :placeholder="placeholder || `请输入${label}`"
      @input="updateValue"
      :maxlength="maxLength"
    >
      <template v-slot:append>
        <el-button
          type="primary"
          native-type="button"
          @click.prevent.stop="handleSendCode"
          :loading="data.loading"
          :disabled="data.time < 60"
        >
          <span v-if="data.time === 60">{{ btnText }}</span>
          <span v-else>（ {{ data.time }} 秒后重试 ）</span>
        </el-button>
      </template>
    </el-input>
    <div v-if="helpText" class="help-text">{{ helpText }}</div>
  </el-form-item>
</template>

<script setup lang="ts">
  import { checkMail, checkMobile } from '@/util/validator.js';
  import { get, post } from '@/core/request';
  import { useMessage } from '@/util/ksMsg.js';
  import toFormData from '@gefangshuai/frontend-utils/js/object/toFormData.js';
  import { computed, onMounted, watch } from 'vue';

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
    btnText: String,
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
    modelValue: [String, Number],
    required: Boolean,
    placeholder: String,
    url: String,
    loginName: String,
  });

  const data = reactive({
    value: undefined,
    interval: undefined,
    loading: false,
    time: 60,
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

  const emitter = defineEmits(['update:modelValue', 'change']);
  const updateValue = () => {
    emitter('update:modelValue', data.value);
    emitter('change', data.value);
  };

  const handleSendCode = () => {
    if (!props.loginName) {
      useMessage().warning(`请输入账号`);
      return false;
    }
    data.loading = true;
    get(props.url, {
      params: {
        loginName: props.loginName,
      },
    })
      .then(code => {
        useMessage().success('发送成功！');
        data.time -= 1;
        data.interval = window.setInterval(() => {
          data.time -= 1;
          if (data.time === 0) {
            data.time = 60;
            window.clearInterval(data.interval);
          }
        }, 1000);
      })
      .finally(() => {
        data.loading = false;
      });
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

<style scoped lang="less"></style>
