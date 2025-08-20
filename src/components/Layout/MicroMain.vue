<script setup lang="ts">
  import { ref, watch, nextTick, onMounted } from 'vue';

  interface Props {
    currentApp: {
      id: string;
      title: string;
      url: string;
    };
  }

  const props = defineProps<Props>();

  const loading = ref(false);
  const error = ref('');
  const currentIframeSrc = ref('');

  // 启动应用
  const startMicroApp = async (appId: string, url: string) => {
    try {
      loading.value = true;
      error.value = '';

      await nextTick();

      // 简单的iframe方式加载外部应用
      currentIframeSrc.value = url;

      // 模拟加载时间
      setTimeout(() => {
        loading.value = false;
      }, 1000);

    } catch (err) {
      console.error('Failed to start micro app:', err);
      error.value = '加载子应用失败，请稍后重试';
      loading.value = false;
    }
  };

  // 监听应用切换
  watch(
    () => props.currentApp,
    (newApp) => {
      if (newApp && newApp.id && newApp.url) {
        startMicroApp(newApp.id, newApp.url);
      }
    },
    { immediate: true }
  );

  onMounted(() => {
    // 初始化
    if (props.currentApp) {
      startMicroApp(props.currentApp.id, props.currentApp.url);
    }
  });
</script>

<template>
  <div class="micro-main">
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-container" v-loading="loading" element-loading-text="正在加载子应用...">
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-container">
      <el-result
        icon="error"
        title="加载失败"
        :sub-title="error"
      >
        <template #extra>
          <el-button type="primary" @click="startMicroApp(currentApp.id, currentApp.url)">
            重新加载
          </el-button>
        </template>
      </el-result>
    </div>

    <!-- 微应用容器 -->
    <div v-else class="app-containers">
      <iframe
        v-if="currentIframeSrc"
        :src="currentIframeSrc"
        class="micro-iframe"
        frameborder="0"
        width="100%"
        height="100%"
      />
      <div v-else class="empty-state">
        <el-empty description="请选择一个应用" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.micro-main {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;

  .loading-container {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .error-container {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .app-containers {
    width: 100%;
    height: 100%;
    position: relative;

    .micro-iframe {
      border: none;
      width: 100%;
      height: 100%;
    }

    .empty-state {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
    }
  }
}
</style>
