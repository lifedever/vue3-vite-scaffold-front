<script setup lang="ts">
  import { post } from '@/core/request';
  import toFormData from '@gefangshuai/frontend-utils/js/object/toFormData.js';
  import { useMessage } from '@/utils/ksMsg';
  import { useModal } from '@/components/Modal/index';
  import { onMounted, reactive, ref, toRaw, watch } from 'vue';
  import clearObj from '@gefangshuai/frontend-utils/js/object/clearObj.js';
  import { CircleCheck } from '@element-plus/icons-vue';

  interface Props {
    model?: Record<string, any>;
    config?: Record<string, any>;
    url?: string;
    formData?: boolean;
    submitBtnText?: string;
    successMessage?: string;
    closeModal?: boolean;
    showCancel?: boolean;
    labelPosition?: 'left' | 'right' | 'top';
    showIcon?: boolean;
    beforeUpload?: Function;
    hideButton?: boolean;
    beforeSubmit?: Function;
  }

  const props = withDefaults(defineProps<Props>(), {
    formData: true,
    submitBtnText: '保存',
    successMessage: '保存成功',
    closeModal: true,
    showCancel: false,
    labelPosition: 'right',
    showIcon: true,
    hideButton: false,
  });

  const formRef = ref(null);
  const loading = ref(false);

  const data = reactive({
    oldModal: undefined,
  });

  const setOldModal = () => {
    data.oldModal = Object.assign({}, {}, props.model);
  };

  const emitter = defineEmits(['success', 'error']);

  const handleSubmit = () => {
    let params = clearObj(toRaw(props.model));
    console.log('formData', params);
    if (!props.url) {
      useMessage().warning('未设置表单url');
      console.warn('请设置url');
      return false;
    }

    if (props.beforeUpload) {
      if (!props.beforeUpload()) {
        return false;
      }
    }

    formRef.value.validate(valid => {
      if (valid) {
        loading.value = true;
        if (props.beforeSubmit) {
          props.beforeSubmit(params);
        }
        post(props.url, props.formData ? toFormData(params) : params)
          .then(args => {
            useMessage().success(props.successMessage);
            emitter('success', args);
            if (props.closeModal) {
              useModal().close();
            }
          })
          .catch(err => {
            console.error(err);
            emitter('error', err);
          })
          .finally(() => {
            loading.value = false;
          });
      }
    });
  };

  watch(
    () => props.model,
    newModal => {
      // Object.keys(newModal).forEach(key => {
      //   if (data.oldModal && newModal[key] !== data.oldModal[key]) {
      //     formRef.value.validateField(key);
      //   }
      // });
      // setOldModal()
    },
    {
      immediate: true,
      deep: true,
    }
  );

  const handleReset = () => {
    formRef.value.resetFields();
  };
  onMounted(() => {
    setOldModal();
  });
</script>

<template>
  <el-form
    ref="formRef"
    :model="model"
    label-width="auto"
    v-bind="config"
    :label-position="labelPosition"
    @submit.native.prevent="handleSubmit"
  >
    <slot></slot>

    <div class="text-center mar-top-lg" v-if="!hideButton">
      <el-button
        v-if="showCancel"
        style="width: 80px"
        @click="() => useModal().close()"
      >
        取消
      </el-button>
      <el-button
        type="primary"
        native-type="submit"
        @click="handleSubmit"
        :loading="loading"
      >
        <el-icon v-if="showIcon">
          <circle-check />
        </el-icon>

        <span>{{ submitBtnText }}</span>
      </el-button>
    </div>
  </el-form>
</template>

<style scoped lang="less"></style>
