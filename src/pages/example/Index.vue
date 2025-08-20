<template>
  <div class="micro-app-page">
    <div class="demo-header">
      <div class="header-content">
        <h1>🚀 微前端框架演示</h1>
        <p>基于Vue3 + TypeScript + Vite的微前端应用系统</p>

        <div class="demo-nav">
          <el-button-group>
            <el-button @click="goToDemo('auto-routes')" type="primary">
              <i class="fa-solid fa-route"></i>
              自动路由演示
            </el-button>
            <el-button @click="goToDemo('micro-frontend')" type="success">
              <i class="fa-solid fa-cubes"></i>
              微前端演示
            </el-button>
            <el-button @click="goToMicroApp" type="warning">
              <i class="fa-solid fa-desktop"></i>
              进入微应用
            </el-button>
          </el-button-group>
        </div>
      </div>
    </div>

    <div class="demo-content">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-card class="feature-card">
            <template #header>
              <h3>
                <i class="fa-solid fa-route"></i>
                自动路由生成
              </h3>
            </template>
            <div class="feature-content">
              <p>基于文件系统结构自动生成Vue Router路由配置</p>
              <ul>
                <li>约定优于配置</li>
                <li>动态参数支持</li>
                <li>嵌套路由</li>
                <li>智能命名</li>
              </ul>
              <el-button
                @click="goToDemo('auto-routes')"
                type="primary"
                style="width: 100%"
              >
                查看演示
              </el-button>
            </div>
          </el-card>
        </el-col>

        <el-col :span="8">
          <el-card class="feature-card">
            <template #header>
              <h3>
                <i class="fa-solid fa-cubes"></i>
                微前端框架
              </h3>
            </template>
            <div class="feature-content">
              <p>支持相对路径组件加载和外部URL iframe加载</p>
              <ul>
                <li>双模式加载</li>
                <li>状态缓存</li>
                <li>跨域支持</li>
                <li>错误处理</li>
              </ul>
              <el-button
                @click="goToDemo('micro-frontend')"
                type="success"
                style="width: 100%"
              >
                查看演示
              </el-button>
            </div>
          </el-card>
        </el-col>

        <el-col :span="8">
          <el-card class="feature-card">
            <template #header>
              <h3>
                <i class="fa-solid fa-desktop"></i>
                微应用系统
              </h3>
            </template>
            <div class="feature-content">
              <p>完整的微应用管理和运行环境</p>
              <ul>
                <li>菜单管理</li>
                <li>应用切换</li>
                <li>状态保持</li>
                <li>实时演示</li>
              </ul>
              <el-button
                @click="goToMicroApp"
                type="warning"
                style="width: 100%"
              >
                进入系统
              </el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-card class="quick-start-card" style="margin-top: 20px">
        <template #header>
          <h3>
            <i class="fa-solid fa-rocket"></i>
            快速开始
          </h3>
        </template>

        <div class="quick-start-content">
          <el-steps :active="1" align-center>
            <el-step title="查看演示" description="了解自动路由和微前端功能" />
            <el-step title="进入系统" description="体验完整的微应用环境" />
            <el-step title="测试功能" description="测试各种路由和微应用加载" />
            <el-step title="查看代码" description="学习实现原理和配置方法" />
          </el-steps>

          <div
            class="quick-actions"
            style="margin-top: 30px; text-align: center"
          >
            <el-button
              @click="goToDemo('auto-routes')"
              size="large"
              type="primary"
            >
              开始演示
            </el-button>
            <el-button
              @click="goToRoute('/debug/routes')"
              size="large"
              type="info"
            >
              路由调试
            </el-button>
            <el-button @click="openGithub" size="large">查看源码</el-button>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import { useMicroAppRouter } from '@/composables/useMicroAppRouter';

  const { currentRoute, isInMicroApp, push, back } = useMicroAppRouter();

  const router = useRouter();

  const goToDemo = (type: string) => {
    const url = `/demo/${type}`;
    push(url);
  };

  const goToMicroApp = () => {
    router.push('/micro-app');
  };

  const goToRoute = (path: string) => {
    router.push(path);
  };

  const openGithub = () => {
    window.open('https://github.com', '_blank');
  };
</script>

<style scoped lang="less">
  .micro-app-page {
    min-height: 100vh;
    overflow: auto;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    .demo-header {
      padding: 60px 20px 40px;
      text-align: center;
      color: white;

      .header-content {
        max-width: 800px;
        margin: 0 auto;

        h1 {
          margin: 0 0 10px 0;
          font-size: 36px;
          font-weight: bold;
        }

        p {
          margin: 0 0 30px 0;
          font-size: 18px;
          opacity: 0.9;
        }

        .demo-nav {
          .el-button-group {
            .el-button {
              padding: 12px 24px;
              font-size: 16px;

              i {
                margin-right: 8px;
              }
            }
          }
        }
      }
    }

    .demo-content {
      padding: 0 20px 40px;
      max-width: 1200px;
      margin: 0 auto;

      .feature-card {
        height: 100%;

        :deep(.el-card__header) {
          background: #f8f9fa;

          h3 {
            margin: 0;
            color: #333;
            font-size: 18px;

            i {
              margin-right: 8px;
              color: #409eff;
            }
          }
        }

        .feature-content {
          p {
            margin: 0 0 15px 0;
            color: #666;
            line-height: 1.6;
          }

          ul {
            margin: 0 0 20px 0;
            padding-left: 20px;

            li {
              margin: 5px 0;
              color: #666;
              font-size: 14px;
            }
          }
        }
      }

      .quick-start-card {
        :deep(.el-card__header) {
          background: #f8f9fa;

          h3 {
            margin: 0;
            color: #333;
            font-size: 20px;

            i {
              margin-right: 8px;
              color: #67c23a;
            }
          }
        }

        .quick-start-content {
          .quick-actions {
            .el-button {
              margin: 0 10px;
            }
          }
        }
      }
    }
  }
</style>
