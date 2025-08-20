<script setup lang="ts">
  import { reactive, ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { ElMessage } from 'element-plus';
  import { useAuth } from '@/utils/auth';

  const router = useRouter();
  const { login } = useAuth();
  const loading = ref(false);

  const form = reactive({
    username: 'admin',
    password: '123456',
  });

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      ElMessage.warning('请输入用户名和密码');
      return;
    }

    loading.value = true;

    try {
      const success = await login(form.username, form.password);

      if (success) {
        ElMessage.success('登录成功');
        router.push('/micro');
      } else {
        ElMessage.error('用户名或密码错误');
      }
    } catch (error) {
      ElMessage.error('登录失败，请稍后重试');
    } finally {
      loading.value = false;
    }
  };
</script>

<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card">
        <div class="header">
          <h1>Vue3 微前端框架</h1>
          <p>欢迎使用，请登录您的账户</p>
        </div>

        <div class="features">
          <div class="feature">🚀 微前端架构</div>
          <div class="feature">📝 TypeScript支持</div>
          <div class="feature">⚡ 约定大于配置</div>
          <div class="feature">🎯 开箱即用</div>
        </div>

        <el-form @submit.prevent="handleLogin" class="login-form">
          <el-form-item>
            <el-input
              v-model="form.username"
              placeholder="请输入用户名"
              size="large"
            />
          </el-form-item>

          <el-form-item>
            <el-input
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              size="large"
              @keyup.enter="handleLogin"
            />
          </el-form-item>

          <div class="demo-info">
            <span>演示账号：admin / 123456</span>
          </div>

          <el-button
            type="primary"
            size="large"
            :loading="loading"
            @click="handleLogin"
            style="width: 100%"
          >
            立即登录
          </el-button>
        </el-form>

        <div class="footer">
          <p>基于 Vue3 + TypeScript + Vite + wujie 构建</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.1) 1px,
      transparent 1px
    );
    background-size: 50px 50px;
    animation: float 20s ease-in-out infinite;
    pointer-events: none;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}

.login-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 450px;
}

.login-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 48px 40px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

.header {
  text-align: center;
  margin-bottom: 32px;

  h1 {
    font-size: 32px;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin: 0 0 8px 0;
  }

  p {
    font-size: 16px;
    color: #64748b;
    margin: 0;
  }
}

.features {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
  border-radius: 16px;

  .feature {
    font-size: 14px;
    color: #475569;
    font-weight: 500;
  }
}

.demo-info {
  text-align: center;
  margin-bottom: 24px;
  font-size: 14px;
  color: #64748b;
}

.footer {
  text-align: center;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid rgba(226, 232, 240, 0.5);

  p {
    margin: 0;
    font-size: 14px;
    color: #64748b;
  }
}

:deep(.el-input__wrapper) {
  height: 52px;
  border-radius: 12px;
  border: 2px solid rgba(226, 232, 240, 0.8);
  background: rgba(255, 255, 255, 0.9);
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(102, 126, 234, 0.3);
  }

  &.is-focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
}

:deep(.el-button--primary) {
  height: 52px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
  }
}

@media (max-width: 768px) {
  .login-card {
    padding: 32px 24px;
  }
}
</style>