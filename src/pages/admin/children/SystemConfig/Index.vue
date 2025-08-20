<script setup>
  import { get } from '@/core/request.js';
  import { onMounted, reactive } from 'vue';
  import BaseContainer from '@/components/Container/BaseContainer/BaseContainer.vue';

  const data = reactive({
    config: undefined,
  });
  const getConfig = () => {
    get(`/api/admin/system/config/default`).then(res => {
      data.config = res;
    });
  };

  onMounted(() => {
    getConfig();
  });
</script>
<template>
  <base-container>
    <div style="word-break: break-all">
      <code>
        {{data.config}}
      </code>
    </div>
  </base-container>
</template>

<style scoped lang="less"></style>
