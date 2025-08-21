<script lang="ts" setup>
  import type { AddModalProps } from './AddModal.types';

  const props = defineProps<AddModalProps>();
</script>

<template>
  <div>
    弹窗内容：{{ props.title }}
  </div>
</template>

<style lang="less"></style>