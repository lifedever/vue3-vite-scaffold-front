<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue';

  const errorCode = ref('502');
  const returnUrl = ref('');
  const isRetrying = ref(false);
  const retryMessage = ref('');
  const retrySuccess = ref(false);

  // 不同错误的信息配置
  const errorMessages = {
    '500': {
      title: '服务器内部错误',
      description: '抱歉，服务器遇到了意外错误',
      suggestion: '请稍后再试，或联系管理员',
    },
    '502': {
      title: '服务器开小差了',
      description: '抱歉，服务器暂时无法响应您的请求',
      suggestion: '请稍后再试，或联系管理员',
    },
    '503': {
      title: '服务器维护中',
      description: '抱歉，服务器正在维护或过载',
      suggestion: '请稍后再试，感谢您的耐心等待',
    },
    '504': {
      title: '服务器响应超时',
      description: '抱歉，服务器响应时间过长',
      suggestion: '请检查网络连接或稍后再试',
    },
  };

  const errorInfo = computed(() => {
    return errorMessages[errorCode.value] || errorMessages['502'];
  });

  // 重试连接功能
  const retryConnection = async () => {
    if (isRetrying.value) return;

    isRetrying.value = true;
    retryMessage.value = '';

    try {
      // 发起健康检查请求，使用原生fetch避免触发错误处理
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000); // 8秒超时

      // 直接检查服务器根路径的可达性
      const response = await fetch(window.location.origin + '/', {
        method: 'GET',
        signal: controller.signal,
        cache: 'no-cache',
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        retrySuccess.value = true;
        retryMessage.value = '正在跳转...';

        // 延迟1秒后跳转，让用户看到成功信息
        setTimeout(() => {
          const targetUrl = returnUrl.value
            ? decodeURIComponent(returnUrl.value)
            : '/';
          // 如果返回地址就是错误页面本身，则跳转到首页
          if (targetUrl.includes('/server-error')) {
            window.location.href = '/';
          } else {
            window.location.href = targetUrl;
          }
        }, 1000);
      } else {
        throw new Error(`服务器返回状态码: ${response.status}`);
      }
    } catch (error) {
      retrySuccess.value = false;
      if (error.name === 'AbortError') {
        retryMessage.value = '连接超时，请稍后再试';
      } else {
        retryMessage.value = '服务器仍然无法访问，请稍后再试';
      }

      // 3秒后清除错误消息
      setTimeout(() => {
        retryMessage.value = '';
      }, 3000);
    } finally {
      isRetrying.value = false;
    }
  };

  const goHome = () => {
    window.location.href = '/';
  };

  onMounted(() => {
    // 从URL参数获取错误代码和返回地址
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const returnUrlParam = urlParams.get('returnUrl');

    if (code && errorMessages[code]) {
      errorCode.value = code;
    }

    if (returnUrlParam) {
      returnUrl.value = returnUrlParam;
    }
  });
</script>

<template>

  <div class="server-error-page">
    <!-- 全屏错误页面 -->
    <div class="error-page-container error-theme-502">
      <div class="error-content">
        <!-- 错误代码图标 -->
        <div class="error-icon">
          <div class="error-number">{{ errorCode.charAt(0) }}</div>
          <div class="error-number">{{ errorCode.charAt(1) }}</div>
          <div class="error-number">{{ errorCode.charAt(2) }}</div>
        </div>

        <!-- 错误信息 -->
        <div class="error-message">
          <h2>{{ errorInfo.title }}</h2>
          <p>{{ errorInfo.description }}</p>
          <p>{{ errorInfo.suggestion }}</p>
        </div>

        <!-- 操作按钮 -->
        <div class="error-actions">
          <button
            class="btn btn-primary"
            @click="retryConnection"
            :disabled="isRetrying"
          >
            <span v-if="isRetrying">检测中...</span>
            <span v-else>重试连接</span>
          </button>
          <button class="btn btn-default" @click="goHome">返回首页</button>
        </div>

        <!-- 重试状态提示 -->
        <div
          v-if="retryMessage"
          class="retry-message"
          :class="{ success: retrySuccess, error: !retrySuccess }"
        >
          {{ retryMessage }}
        </div>

        <!-- 装饰性元素 -->
        <div class="floating-elements">
          <div
            class="float-item"
            v-for="i in 4"
            :key="i"
            :class="`item-${i}`"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>

  @import '@/assets/less/error-page.less';

  // 全屏页面样式，不依赖任何框架
  .server-error-page {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    .error-page-container {
      min-height: 100vh;
      margin: 0;
    }
  }

  // 自定义按钮样式，不依赖Element Plus
  .btn {
    display: inline-block;
    padding: 12px 24px;
    margin: 0 8px;
    border: none;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 400;
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 100px;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    }

    &.btn-primary {
      background: #409eff;
      color: white;

      &:hover {
        background: #66b1ff;
      }
    }

    &.btn-default {
      background: white;
      color: #606266;
      border: 1px solid #dcdfe6;

      &:hover {
        background: #ecf5ff;
        border-color: #c6e2ff;
        color: #409eff;
      }
    }
  }

  // 重试消息样式
  .retry-message {
    margin-top: var(--spacing-lg);
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--border-radius-base);
    font-size: 14px;
    text-align: center;
    animation: fadeInUp 0.3s ease;

    &.success {
      background: #f0f9f0;
      color: #52c41a;
      border: 1px solid #b7eb8f;
    }

    &.error {
      background: #fff2f0;
      color: #ff4d4f;
      border: 1px solid #ffccc7;
    }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  // 按钮禁用状态
  .btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;

    &:hover {
      transform: none !important;
      box-shadow: none !important;
    }
  }

  // 响应式设计
  @media (max-width: 768px) {
    .error-actions {
      flex-direction: column;
      align-items: center;

      .btn {
        width: 100%;
        max-width: 200px;
        margin: 4px 0;
      }
    }
  }
</style>
