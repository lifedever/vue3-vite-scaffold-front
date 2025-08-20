<script setup lang="ts">
  import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue';
  import { buildMicroAppUrl } from '@/utils/microAppParams.ts';
  import { microAppStateManager } from '@/utils/microAppState.ts';
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';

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

  const loading = ref(false);
  const error = ref('');
  const currentIframeSrc = ref('');

  // 启动应用
  const startMicroApp = async (
    appId: string,
    url: string,
    params?: Record<string, any>
  ) => {
    try {
      loading.value = true;
      error.value = '';

      await nextTick();

      // 检查是否有保存的URL状态
      const savedUrl = microAppStateManager.getAppUrl(appId);
      let finalUrl = url;

      if (savedUrl) {
        // 使用保存的URL状态
        finalUrl = savedUrl;
        console.log(`恢复微应用 ${appId} 的URL状态:`, savedUrl);
      } else {
        // 构建带参数的URL
        finalUrl = buildMicroAppUrl(url, appId, params);
      }

      // 简单的iframe方式加载外部应用
      currentIframeSrc.value = finalUrl;

      // 保存当前URL状态
      microAppStateManager.setAppUrl(appId, finalUrl);

      console.log(`加载微应用 ${appId}:`, finalUrl);

      // 模拟加载时间
      setTimeout(() => {
        loading.value = false;

        // 恢复滚动位置
        const savedScrollPosition =
          microAppStateManager.getScrollPosition(appId);
        if (savedScrollPosition) {
          setTimeout(() => {
            const iframe = document.querySelector(
              `iframe[src="${finalUrl}"]`
            ) as HTMLIFrameElement;
            if (iframe && iframe.contentWindow) {
              try {
                iframe.contentWindow.scrollTo(
                  savedScrollPosition.x,
                  savedScrollPosition.y
                );
              } catch (e) {
                console.warn('无法恢复滚动位置，可能是跨域限制:', e);
              }
            }
          }, 500);
        }
      }, 1000);
    } catch (err) {
      console.error('Failed to start micro app:', err);
      error.value = '加载子应用失败，请稍后重试';
      loading.value = false;
    }
  };

  // 监听iframe滚动事件（如果可能的话）
  const setupScrollListener = (appId: string) => {
    const iframe = document.querySelector(
      `iframe[src*="${appId}"]`
    ) as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.addEventListener('scroll', () => {
          const x = iframe.contentWindow!.scrollX;
          const y = iframe.contentWindow!.scrollY;
          microAppStateManager.setScrollPosition(appId, x, y);
        });
      } catch (e) {
        console.warn('无法监听iframe滚动事件，可能是跨域限制:', e);
      }
    }
  };

  // 监听应用切换
  watch(
    () => props.currentApp,
    newApp => {
      if (newApp && newApp.id && newApp.url) {
        startMicroApp(newApp.id, newApp.url, newApp.params);
      }
    },
    { immediate: true }
  );

  onMounted(() => {
    // 初始化
    if (props.currentApp) {
      startMicroApp(
        props.currentApp.id,
        props.currentApp.url,
        props.currentApp.params
      );
      // 设置滚动监听
      setTimeout(() => {
        setupScrollListener(props.currentApp.id);
      }, 2000);
    }
  });

  onUnmounted(() => {
    // 保存当前状态
    if (props.currentApp) {
      microAppStateManager.setAppUrl(
        props.currentApp.id,
        currentIframeSrc.value
      );
    }
  });
</script>

<template>
  <div class="micro-main">
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-container">
      <div class="loading-content">
        <FontAwesomeIcon icon="fa-solid fa-spinner" class="loading-icon" />
        <p>正在加载子应用...</p>
      </div>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-container">
      <el-result icon="error" title="加载失败" :sub-title="error">
        <template #extra>
          <el-button
            type="primary"
            @click="startMicroApp(currentApp.id, currentApp.url)"
          >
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

      .loading-content {
        text-align: center;
        color: #666;

        .loading-icon {
          font-size: 32px;
          color: #409eff;
          animation: rotate 2s linear infinite;
          margin-bottom: 16px;
        }

        p {
          margin: 0;
          font-size: 14px;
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
