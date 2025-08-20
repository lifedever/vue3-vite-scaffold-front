<script setup lang="ts">
  import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue';
  import { initMicroApps, startMicroApp, destroyMicroApp, microApps } from '@/utils/wujie.ts';
  import { buildMicroAppUrl } from '@/utils/microAppParams.ts';
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';

  interface Props {
    currentApp: {
      id: string;
      title: string;
      url: string;
      params?: Record<string, any>;
    };
  }

  const props = defineProps<Props>();

  const loading = ref(false);
  const error = ref('');
  const useWujie = ref(true); // 是否使用wujie，可以切换为iframe模式

  // 启动应用
  const startApp = async (appId: string, url: string, params?: Record<string, any>) => {
    try {
      loading.value = true;
      error.value = '';

      await nextTick();

      if (useWujie.value) {
        // 使用wujie模式
        // 销毁其他应用
        microApps.forEach(app => {
          if (app.name !== appId) {
            destroyMicroApp(app.name);
          }
        });

        // 启动新应用，传递参数
        await startMicroApp(appId, `#wujie-container-${appId}`, params);
      } else {
        // 使用iframe模式作为降级方案
        const iframe = document.getElementById(`iframe-container-${appId}`) as HTMLIFrameElement;
        if (iframe) {
          // 构建带参数的URL
          const urlWithParams = buildMicroAppUrl(url, appId, params);
          iframe.src = urlWithParams;
        }
      }

    } catch (err) {
      console.error('Failed to start micro app:', err);
      error.value = '加载子应用失败，请稍后重试';
      // 降级到iframe模式
      useWujie.value = false;
      const iframe = document.getElementById(`iframe-container-${appId}`) as HTMLIFrameElement;
      if (iframe) {
        const urlWithParams = buildMicroAppUrl(url, appId, params);
        iframe.src = urlWithParams;
      }
    } finally {
      loading.value = false;
    }
  };

  // 切换模式
  const toggleMode = () => {
    useWujie.value = !useWujie.value;
    if (props.currentApp) {
      startApp(props.currentApp.id, props.currentApp.url);
    }
  };

  // 监听应用切换
  watch(
    () => props.currentApp,
    (newApp) => {
      if (newApp && newApp.id && newApp.url) {
        startApp(newApp.id, newApp.url, newApp.params);
      }
    },
    { immediate: true }
  );

  onMounted(() => {
    // 初始化wujie
    try {
      initMicroApps();
    } catch (err) {
      console.warn('Wujie initialization failed, falling back to iframe mode:', err);
      useWujie.value = false;
    }
  });

  onUnmounted(() => {
    // 清理所有应用
    if (useWujie.value) {
      microApps.forEach(app => {
        destroyMicroApp(app.name);
      });
    }
  });
</script>

<template>
  <div class="micro-main">
    <!-- 工具栏 -->
    <div class="toolbar">
      <div class="mode-switch">
        <el-switch
          v-model="useWujie"
          @change="toggleMode"
          active-text="Wujie模式"
          inactive-text="Iframe模式"
          size="small"
        />
      </div>
      <div class="app-info">
        <el-tag size="small" :type="useWujie ? 'success' : 'info'">
          {{ useWujie ? 'Wujie微前端' : 'Iframe嵌入' }}
        </el-tag>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-if="loading" class="loading-container">
      <div class="loading-content">
        <FontAwesomeIcon
          icon="fa-solid fa-spinner"
          class="loading-icon"
        />
        <p>正在加载子应用...</p>
      </div>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-container">
      <el-result
        icon="error"
        title="加载失败"
        :sub-title="error"
      >
        <template #extra>
          <el-button type="primary" @click="startApp(currentApp.id, currentApp.url)">
            重新加载
          </el-button>
          <el-button @click="toggleMode">
            切换到{{ useWujie ? 'Iframe' : 'Wujie' }}模式
          </el-button>
        </template>
      </el-result>
    </div>

    <!-- 微应用容器 -->
    <div v-else class="app-containers">
      <!-- Wujie容器 -->
      <template v-if="useWujie">
        <div 
          v-for="app in microApps" 
          :key="app.name"
          :id="`wujie-container-${app.name}`"
          class="micro-container"
          :class="{ active: currentApp.id === app.name }"
        />
      </template>
      
      <!-- Iframe容器 -->
      <template v-else>
        <iframe 
          v-for="app in microApps"
          :key="`iframe-${app.name}`"
          :id="`iframe-container-${app.name}`"
          class="micro-iframe"
          :class="{ active: currentApp.id === app.name }"
          frameborder="0"
          width="100%"
          height="100%"
        />
      </template>
    </div>
  </div>
</template>

<style scoped lang="less">
.micro-main {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  .toolbar {
    height: 40px;
    background: #f8f9fa;
    border-bottom: 1px solid #e9ecef;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    flex-shrink: 0;

    .mode-switch {
      display: flex;
      align-items: center;
    }

    .app-info {
      display: flex;
      align-items: center;
    }
  }

  .loading-container {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;

    .loading-content {
      text-align: center;
      color: #666;

      .loading-icon {
        font-size: 32px;
        color: #409EFF;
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
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .app-containers {
    flex: 1;
    position: relative;
    overflow: hidden;

    .micro-container,
    .micro-iframe {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: none;

      &.active {
        display: block;
      }
    }

    .micro-iframe {
      border: none;
    }
  }
}
</style>
