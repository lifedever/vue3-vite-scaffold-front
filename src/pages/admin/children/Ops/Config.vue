<script setup>
  import BaseContainer from '@/components/Container/BaseContainer/BaseContainer.vue';
  import { get } from '@/core/request.js';
  import { onMounted, reactive } from 'vue';

  const data = reactive({
    config: undefined,
  });

  const loadConfig = () => {
    get(`/api/admin/ops/youzan/config`).then(res => {
      data.config = res;
    });
  };

  onMounted(() => {
    loadConfig();
  });
</script>

<template>
  <base-container>
    <pre
      >{{ data.config }}
    </pre>
  </base-container>
</template>

<style scoped lang="less"></style>
