<script setup lang="ts">
  import { computed, ref, watch, onMounted } from 'vue';
  import { buildMicroAppUrl, getAppParams } from '@/utils/microAppParams.ts';

  interface Props {
    currentApp?: {
      id: string;
      title: string;
      url: string;
      path?: string;
      params?: Record<string, any>;
    } | null;
  }

  const props = defineProps<Props>();

  // iframe加载状态
  const iframeLoading = ref(true);
  const iframeError = ref(false);

  // 计算当前应用的URL和参数
  const currentAppUrl = computed(() => {
    if (!props.currentApp) return '';
    return buildMicroAppUrl(props.currentApp.url, props.currentApp.id, props.currentApp.params);
  });

  // iframe加载完成处理
  const handleIframeLoad = () => {
    console.log(`微应用 ${props.currentApp?.id} 加载完成`);
    iframeLoading.value = false;
    iframeError.value = false;
  };

  // iframe加载错误处理
  const handleIframeError = () => {
    console.error(`微应用 ${props.currentApp?.id} 加载失败`);
    iframeLoading.value = false;
    iframeError.value = true;
  };

  // 监听应用切换，重置状态
  watch(() => props.currentApp, (newApp) => {
    if (newApp) {
      iframeLoading.value = true;
      iframeError.value = false;
      console.log(`切换到微应用: ${newApp.title} (${newApp.url})`);
    }
  });

  onMounted(() => {
    console.log('MicroIframe 组件已挂载');
  });
</script>

<template>
  <div class="micro-main">
    <!-- 微应用容器 -->
    <div class="app-container">
      <!-- iframe微应用 -->
      <iframe
        v-if="currentApp && currentApp.id && currentAppUrl"
        :key="currentApp.id"
        :src="currentAppUrl"
        :title="currentApp.title"
        class="micro-iframe"
        frameborder="0"
        width="100%"
        height="100%"
        @load="handleIframeLoad"
        @error="handleIframeError"
      />

      <!-- 加载状态 -->
      <div v-if="iframeLoading && currentApp" class="loading-state">
        <div class="loading-content">
          <i class="fa-solid fa-spinner loading-icon"></i>
          <p>正在加载 {{ currentApp.title }}...</p>
        </div>
      </div>

      <!-- 错误状态 -->
      <div v-if="iframeError && currentApp" class="error-state">
        <div class="error-content">
          <i class="fa-solid fa-exclamation-triangle error-icon"></i>
          <p>{{ currentApp.title }} 加载失败</p>
          <p class="error-detail">请检查应用地址是否正确或网络连接</p>
          <button @click="iframeError = false; iframeLoading = true" class="retry-btn">
            重新加载
          </button>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="!currentApp" class="empty-state">
        <div class="empty-content">
          <i class="fa-solid fa-cube empty-icon"></i>
          <p>请选择一个微应用</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.micro-main {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
}

.app-container {
  position: fixed;
  top: 64px; // 头部高度
  left: 80px; // 左侧菜单宽度
  width: calc(100% - 80px); // 总宽度减去左侧菜单宽度
  height: calc(100vh - 64px); // 总高度减去头部高度
  overflow: hidden;
  z-index: 1;
  background: white;

  .micro-iframe {
    width: 100%;
    height: 100%;
    border: none;
    background: white;
  }
}

.loading-state,
.error-state,
.empty-state {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  z-index: 2;
}

.loading-content,
.error-content,
.empty-content {
  text-align: center;
  color: #666;

  .loading-icon {
    font-size: 32px;
    color: #409EFF;
    animation: rotate 2s linear infinite;
    margin-bottom: 16px;
  }

  .error-icon {
    font-size: 32px;
    color: #F56C6C;
    margin-bottom: 16px;
  }

  .empty-icon {
    font-size: 48px;
    color: #ddd;
    margin-bottom: 16px;
  }

  p {
    margin: 8px 0;
    font-size: 16px;
  }

  .error-detail {
    font-size: 14px;
    color: #999;
    margin-bottom: 16px;
  }

  .retry-btn {
    padding: 8px 16px;
    background: #409EFF;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;

    &:hover {
      background: #66b1ff;
    }
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
