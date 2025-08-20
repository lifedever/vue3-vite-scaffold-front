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
  <div class="login">
    <div class="left">
      <div class="login-form">
        <div class="form-header">
          <div class="title">
            <div>Vue3 脚手架</div>
          </div>
          <div class="sub-title">欢迎使用，请登录您的账户</div>
        </div>

        <div class="title-list">
          <div class="item">
            <span class="item-text">现代化架构</span>
          </div>
          <div class="item">
            <span class="item-text">TypeScript支持</span>
          </div>
          <div class="item">
            <span class="item-text">开箱即用</span>
          </div>
        </div>

        <div class="form-container">
          <el-form @submit.prevent="handleLogin">
            <div class="input-group">
              <el-input
                v-model="form.username"
                placeholder="请输入用户名"
                size="large"
              />
            </div>

            <div class="input-group">
              <el-input
                v-model="form.password"
                type="password"
                placeholder="请输入密码"
                size="large"
                @keyup.enter="handleLogin"
              />
            </div>

            <div class="forgot-password">
              <span class="forgot-text">演示账号：</span>
              <span class="contact-text">admin / 123456</span>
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
        </div>
      </div>
    </div>
    <div class="right"></div>
  </div>
</template>

<style scoped lang="less">
  .login {
    height: 100vh;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    background: #f8fafc;
    position: relative;
    overflow: hidden;
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0px) rotate(0deg);
    }
    50% {
      transform: translateY(-20px) rotate(180deg);
    }
  }

  .login-form {
    width: 100%;
    max-width: 420px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 24px;
    padding: 48px 40px;
    box-shadow:
      0 25px 50px rgba(0, 0, 0, 0.15),
      0 0 0 1px rgba(255, 255, 255, 0.2);
    position: relative;
    z-index: 2;

    // 添加微妙的内阴影
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border-radius: 24px;
      padding: 1px;
      background: linear-gradient(
        145deg,
        rgba(255, 255, 255, 0.3),
        rgba(255, 255, 255, 0.1)
      );
      mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      mask-composite: exclude;
      pointer-events: none;
    }

    .form-header {
      text-align: center;
      margin-bottom: 32px;
    }

    .title {
      font-size: 32px;
      line-height: 1.2;
      font-weight: 700;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 8px;
    }

    .sub-title {
      font-size: 16px;
      color: #64748b;
      font-weight: 400;
    }

    .form-container {
      position: relative;
    }

    .input-group {
      position: relative;
      margin-bottom: 20px;
    }

    .forgot-password {
      margin-top: -10px;
      margin-bottom: 24px;
      text-align: center;
      font-size: 14px;

      .forgot-text {
        color: #64748b;
        margin-right: 4px;
      }

      .contact-text {
        color: var(--el-color-primary);
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
          color: #764ba2;
          text-decoration: underline;
        }
      }
    }

    .title-list {
      color: #475569;
      font-size: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      position: relative;
      padding: 24px 0;
      margin-bottom: 32px;
      background: linear-gradient(
        135deg,
        rgba(102, 126, 234, 0.05) 0%,
        rgba(118, 75, 162, 0.05) 100%
      );
      border-radius: 16px;
      padding: 20px;

      .item {
        position: relative;
        padding-left: 24px;
        font-weight: 500;
        transition: all 0.3s ease;

        &:hover {
          color: var(--el-color-primary);
          transform: translateX(4px);
        }

        &:before {
          content: '';
          width: 6px;
          height: 6px;
          display: block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          position: absolute;
          top: calc(50% - 3px);
          left: 8px;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
        }
      }
    }
  }

  .left {
    width: 45%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    height: 100vh;
    padding: 40px;
    position: relative;
    z-index: 1;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    // 添加现代化的背景装饰，只在左侧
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

    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background:
        linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%),
        linear-gradient(-45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.05) 75%),
        linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.05) 75%);
      background-size: 60px 60px;
      background-position:
        0 0,
        0 30px,
        30px -30px,
        -30px 0px;
      pointer-events: none;
      opacity: 0.3;
    }

    :deep(.el-input__wrapper) {
      height: 52px;
      border-radius: 12px;
      border: 2px solid rgba(226, 232, 240, 0.8);
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);

      &:hover {
        border-color: rgba(102, 126, 234, 0.3);
        box-shadow: 0 8px 25px rgba(102, 126, 234, 0.15);
      }

      &.is-focus {
        border-color: #667eea;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
      }
    }

    :deep(.el-input__inner) {
      font-size: 16px;
      font-weight: 500;
      color: #334155;

      &::placeholder {
        color: #94a3b8;
        font-weight: 400;
      }
    }

    :deep(.el-form-item) {
      margin-bottom: 24px;
    }

    :deep(.el-button--primary) {
      width: 100%;
      height: 52px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
      }

      &:active {
        transform: translateY(0);
      }
    }
  }

  .right {
    height: 100vh;
    background: url('../../assets/imgs/bg-v_2.jpg') no-repeat;
    background-position: center center;
    background-size: cover;
    flex: 1;
    position: relative;
  }

  // 响应式设计
  @media (max-width: 768px) {
    .login {
      flex-direction: column;

      .left {
        width: 100%;
        height: auto;
        min-height: 100vh;
        padding: 20px;
      }

      .right {
        display: none;
      }

      .login-form {
        max-width: 100%;
        padding: 32px 24px;
        margin: 20px 0;
      }
    }
  }
</style>
