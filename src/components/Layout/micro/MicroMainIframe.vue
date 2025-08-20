<script setup lang="ts">
  import { computed, ref, watch, onMounted, provide } from 'vue';
  import { useRouter } from 'vue-router';
  import { buildMicroAppUrl, getAppParams } from '@/utils/microAppParams.ts';
  import { microAppRouter } from '@/utils/microAppRouter';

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
  const router = useRouter();

  // iframe加载状态
  const iframeLoading = ref(true);
  const iframeError = ref(false);

  // 判断是否为相对路径
  const isRelativePath = computed(() => {
    if (!props.currentApp?.url) return false;
    return props.currentApp.url.startsWith('/');
  });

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

  // 获取相对路径对应的组件（使用微应用路由管理器）
  const getRelativePathComponent = (url: string) => {
    console.log(`🔍 查找相对路径组件: ${url}`);

    // 使用微应用路由管理器获取组件
    const componentLoader = microAppRouter.getRouteComponent(url);

    if (componentLoader) {
      console.log(`✅ 找到相对路径组件映射: ${url}`);
      return componentLoader;
    } else {
      console.warn(`❌ 未找到相对路径组件映射: ${url}`);
      console.log('📋 支持的相对路径:', microAppRouter.getSupportedRoutes());
      return null;
    }
  };

  // 当前相对路径组件
  const currentRelativeComponent = ref<any>(null);

  // 微应用路由状态
  const microAppRoute = microAppRouter.currentRoute;

  // 为子组件提供微应用路由器
  provide('microAppRouter', microAppRouter);

  // 监听应用切换，重置状态
  watch(() => props.currentApp, async (newApp) => {
    if (newApp) {
      if (newApp.url.startsWith('/')) {
        // 相对路径，加载对应组件
        console.log(`相对路径微应用，在容器中加载: ${newApp.url}`);

        // 初始化微应用路由
        microAppRouter.replace(newApp.url);

        const componentLoader = getRelativePathComponent(newApp.url);
        if (componentLoader) {
          try {
            currentRelativeComponent.value = await componentLoader();
          } catch (error) {
            console.error(`加载相对路径组件失败: ${newApp.url}`, error);
            currentRelativeComponent.value = null;
          }
        } else {
          console.warn(`未找到相对路径对应的组件: ${newApp.url}`);
          currentRelativeComponent.value = null;
        }
        return;
      }

      // 否则使用iframe加载
      currentRelativeComponent.value = null;
      iframeLoading.value = true;
      iframeError.value = false;
      console.log(`切换到微应用: ${newApp.title} (${newApp.url})`);
    }
  }, { immediate: true });

  // 监听微应用内部路由变化
  watch(microAppRoute, async (newRoute) => {
    if (newRoute && isRelativePath.value) {
      console.log(`🧭 微应用路由变化: ${newRoute.currentPath}`);

      const componentLoader = getRelativePathComponent(newRoute.currentPath);
      if (componentLoader) {
        try {
          currentRelativeComponent.value = await componentLoader();
        } catch (error) {
          console.error(`加载微应用路由组件失败: ${newRoute.currentPath}`, error);
        }
      }
    }
  }, { deep: true });

  onMounted(() => {
    console.log('MicroIframe 组件已挂载');
  });
</script>

<template>
  <div class="micro-main">
    <!-- 微应用容器 -->
    <div class="app-container">
      <!-- 相对路径组件（在容器中渲染） -->
      <div v-if="currentApp && isRelativePath" class="relative-path-container">
        <component
          v-if="currentRelativeComponent"
          :is="currentRelativeComponent.default || currentRelativeComponent"
          class="relative-path-component"
        />
        <div v-else class="relative-path-error">
          <div class="error-content">
            <i class="fa-solid fa-exclamation-triangle error-icon"></i>
            <p>无法加载 {{ currentApp.title }}</p>
            <p class="error-detail">相对路径 {{ currentApp.url }} 对应的组件未找到</p>
          </div>
        </div>
      </div>

      <!-- iframe微应用（仅用于外部URL） -->
      <iframe
        v-if="currentApp && currentApp.id && currentAppUrl && !isRelativePath"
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

      <!-- 加载状态（仅iframe） -->
      <div v-if="iframeLoading && currentApp && !isRelativePath" class="loading-state">
        <div class="loading-content">
          <i class="fa-solid fa-spinner loading-icon"></i>
          <p>正在加载 {{ currentApp.title }}...</p>
        </div>
      </div>

      <!-- 错误状态（仅iframe） -->
      <div v-if="iframeError && currentApp && !isRelativePath" class="error-state">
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

  .relative-path-container {
    width: 100%;
    height: 100%;
    overflow: auto;
    background: white;

    .relative-path-component {
      width: 100%;
      height: 100%;
      min-height: 100%;
    }
  }

  .relative-path-error {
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
}

.relative-path-info,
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

.info-content,
.loading-content,
.error-content,
.empty-content {
  text-align: center;
  color: #666;

  .info-icon {
    font-size: 32px;
    color: #67C23A;
    margin-bottom: 16px;
  }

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

  .info-detail,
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
