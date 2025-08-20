<template>
  <el-form
    ref="formRef"
    :model="model"
    label-width="auto"
    v-bind="config"
    @submit.native.prevent
  >
    <slot></slot>
    <div></div>
    <div v-if="actions.length !== 0" class="text-center mar-top-lg">
      <el-button
        v-for="a in actions"
        :loading="a.submitting"
        :type="a.color"
        @click="handleSubmit(a)"
      >
        {{ a.label }}
      </el-button>
    </div>
  </el-form>
</template>

<script setup lang="ts">
  import { post } from '@/core/request';
  import toFormData from '@gefangshuai/frontend-utils/js/object/toFormData.js';
  import { useMessage } from '@/util/ksMsg.js';
  import { useModal } from '@/components/Modal/index';
  import { onMounted, ref, watch } from 'vue';

  const props = defineProps({
    model: Object,
    config: Object,
    readonly: {
      type: Boolean,
      default: false,
    },
    url: String,
    actions: {
      type: Array,
      required: false,
      default: [],
    },
    formData: {
      type: Boolean,
      default: true,
    },
    closeModal: {
      type: Boolean,
      default: true,
    },
  });

  const formRef = ref(null);
  const loading = ref(false);

  const data = reactive({
    oldModel: undefined,
  });

  const setOldModel = () => {
    data.oldModel = Object.assign({}, {}, props.model);
  };

  const emitter = defineEmits(['success']);

  const sendSubmitRequest = a => {
    const actionId = a.id;
    const readonly = props.readonly;
    a.submitting = true;
    loading.value = true;
    const params = Object.assign({}, props.model, {
      actionId: actionId,
      readonly: readonly,
    });
    post(props.url, props.formData ? toFormData(params) : params, {
      params: {
        actionId: actionId,
        readonly: readonly,
      },
    })
      .then(args => {
        useMessage().success('保存成功！');
        emitter('success', args);
        if (props.closeModal) {
          useModal().close();
        }
      })
      .finally(() => {
        loading.value = false;
        a.submitting = false;
      });
  };

  const handleSubmit = a => {
    if (props.readonly) {
      sendSubmitRequest(a);
    } else {
      formRef.value.validate(valid => {
        if (valid) {
          sendSubmitRequest(a);
        }
      });
    }
  };

  watch(
    () => props.model,
    (value, oldValue) => {
      const fields = [];
      Object.keys(data.oldModel).forEach(key => {
        if (data.oldModel[key] !== value[key]) {
          fields.push(key);
        }
      });
      if (fields.length > 0) formRef.value.validateField(fields);
    },
    {
      deep: true,
    }
  );

  onMounted(() => {
    setOldModel();
  });
</script>

<style scoped lang="less"></style>
