<script setup lang="ts">
  import { onMounted, reactive } from 'vue';
  import emitter from '@/utils/browser/emitter';

  const data = reactive({
    visible: false,
    content: '操作中，请稍后...',
  });

  const handleOpenLoading = config => {
    data.visible = true;
    data.content = config?.content || '操作中，请稍后...';
  };

  const handleCloseLoading = () => {
    data.visible = false;
  };

  onMounted(() => {
    emitter.on('bus_openLoading', handleOpenLoading);
    emitter.on('bus_closeLoading', handleCloseLoading);
  });
</script>

<template>
  <transition name="fade">
    <div class="ks-loading-container" v-if="data.visible">
      <div class="ks-loading">
        {{ data.content }}
      </div>
    </div>
  </transition>
</template>

<style scoped lang="less">
  .ks-loading-container {
    position: fixed;
    top: 0;
    bottom: 0;
    width: 100%;
    background: rgba(0, 0, 0, 0);
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: flex-start;

    .ks-loading {
      top: 100px;
      min-width: 150px;
      max-width: 400px;
      display: inline-block;
      background: rgba(0, 0, 0, 0.75);
      padding: 8px 20px;
      margin: 5px auto 0;
      border-radius: 2px;
      color: #fff;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
    }
  }
</style>
