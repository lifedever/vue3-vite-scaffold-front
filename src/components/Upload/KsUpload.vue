<template>
  <el-upload
    :disabled="disabled"
    :action="actionUrl"
    :show-file-list="false"
    :multiple="multiple"
    :data="params"
    :headers="headers"
    :accept="accept"
    style="display: inline"
    :on-success="handleSuccess"
    :on-progress="handleProgress"
    :on-error="handleError"
  >
    <slot :uploading="uploading"></slot>
    <template #tip v-if="tip">
      <div class="el-upload__tip">
        {{ tip }}
      </div>
    </template>
  </el-upload>
</template>

<script setup lang="ts">
  import { useMessage } from '@/utils/browser/ui';
  import { computed, ref } from 'vue';

  const props = defineProps({
    action: {
      type: String,
      default: '/api/base/attachments/upload',
    },
    multiple: {
      type: Boolean,
    },
    disabled: {
      type: Boolean,
    },
    headers: Object,
    params: Object,
    accept: {
      type: String,
      default: '*',
    },
    tip: String,
    className: String,
  });

  const uploading = ref(false);

  const actionUrl = computed(() => props.action);
  const emitter = defineEmits(['success', 'progress']);
  const handleProgress = res => {
    emitter('progress', res);
    uploading.value = true;
  };
  const handleSuccess = res => {
    emitter('success', res);
    uploading.value = false;
  };
  const handleError = () => {
    useMessage().warning('上传失败！');
    uploading.value = false;
  };
</script>

<style scoped lang="less"></style>
