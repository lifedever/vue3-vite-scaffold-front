<script setup>
  import { reactive } from 'vue';
  import { useConfirm } from '@/components/Confirm/index.js';
  import { post } from '@/core/request.js';
  import { useModal } from '@/components/Modal/index.js';

  const props = defineProps({
    record: Object,
    callback: Function,
  });

  const data = reactive({
    form: {},
  });

  const handleReset = () => {
    useConfirm()
      .deleteConfirm('再次确认！确认要重置当前用户数据吗？')
      .then(() => {
        post(`/api/admin/wechat/users/${props.record.id}/reset`).then(() => {
          props.callback();
          useModal().close()
        });
      });
  };
</script>

<template>
  <div>
    <p style="margin-top: 0; font-size: 16px">确认要初始化当前用户数据吗？</p>
    <p class="text-danger text-bold">注意：此功能只能用于测试环境！</p>
    <p class="text-danger text-bold">注意：此功能只能用于测试环境！</p>
    <p class="text-danger text-bold">注意：此功能只能用于测试环境！</p>
    <div class="margin-top-lgg text-center">
      <el-button type="primary" @click="handleReset">确认初始化</el-button>
    </div>
  </div>
</template>

<style scoped lang="less"></style>
