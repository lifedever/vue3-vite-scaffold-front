<script setup lang="ts">
  import { computed, onMounted, reactive, watch } from 'vue';
  import { copyText } from 'vue3-clipboard';

  const props = defineProps({
    content: undefined,
    text: String,
  });

  const data = reactive({
    content: '',
    visible: false,
  });
  const initContent = () => {
    data.content = props.content;
  };
  const handleCopy = () => {
    copyText(props.text, undefined, (error, event) => {
      data.content = '复制成功!';
    });
  };
  watch(
    () => data.visible,
    () => {
      initContent();
    },
    {
      immediate: true,
    }
  );
</script>

<template>
  <el-tooltip
    v-model:visible="data.visible"
    :placement="'top'"
    :content="data.content"
  >
    <el-link :underline="'never'" type="primary" @click="handleCopy">
      <slot></slot>
    </el-link>
  </el-tooltip>
</template>

<style scoped lang="less"></style>
