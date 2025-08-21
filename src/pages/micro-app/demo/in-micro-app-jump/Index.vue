<template>
  <div class="example-page">
    <el-card class="example-card">
      <template #header>
        <h2>🎯 微应用内部路由演示</h2>
      </template>

      <div class="example-content">
        <el-alert
          title="微应用路由系统"
          type="success"
          :closable="false"
          show-icon
          style="margin-bottom: 20px"
        >
          <p>
            这个页面演示了微应用内部的路由跳转功能，所有跳转都在app-container中进行，不会替换整个浏览器页面。
          </p>
          <p>
            <strong>当前路径：</strong>
            {{ currentRoute?.currentPath || '/example' }}
          </p>
          <p>
            <strong>是否在微应用中：</strong>
            {{ isInMicroApp ? '是' : '否' }}
          </p>
        </el-alert>

        <div class="route-demo">
          <h3>🧭 微应用路由跳转演示</h3>

          <el-row :gutter="20">
            <el-col :span="12">
              <el-card class="demo-card">
                <template #header>
                  <span>使用编程式导航</span>
                </template>
                <div class="demo-actions">
                  <div class="action-item">
                    <el-button @click="navigateToUser" type="primary">
                      <i class="fa-solid fa-user"></i>
                      跳转到用户页面
                    </el-button>
                  </div>
                  <div class="action-item">
                    <el-button @click="navigateToDashboard" type="success">
                      <i class="fa-solid fa-dashboard"></i>
                      跳转到仪表盘
                    </el-button>
                  </div>
                  <div class="action-item">
                    <el-button @click="navigateToSettings" type="warning">
                      <i class="fa-solid fa-cog"></i>
                      跳转到设置页面
                    </el-button>
                  </div>
                  <div class="action-item">
                    <el-button @click="navigateBack" type="info">
                      <i class="fa-solid fa-arrow-left"></i>
                      返回上一页
                    </el-button>
                  </div>
                </div>
              </el-card>
            </el-col>

            <el-col :span="12">
              <el-card class="demo-card">
                <template #header>
                  <span>路由信息</span>
                </template>
                <div class="route-details">
                  <el-descriptions :column="1" border>
                    <el-descriptions-item label="当前路径">
                      {{ currentRoute?.currentPath || '未知' }}
                    </el-descriptions-item>
                    <el-descriptions-item label="微应用状态">
                      <el-tag :type="isInMicroApp ? 'success' : 'danger'">
                        {{ isInMicroApp ? '微应用环境' : '普通环境' }}
                      </el-tag>
                    </el-descriptions-item>
                    <el-descriptions-item label="路由参数">
                      {{ JSON.stringify(currentRoute?.params || {}) }}
                    </el-descriptions-item>
                    <el-descriptions-item label="查询参数">
                      {{ JSON.stringify(currentRoute?.query || {}) }}
                    </el-descriptions-item>
                  </el-descriptions>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { ElMessage } from 'element-plus';
  import { useMicroAppRouter } from '@/composables/useMicroAppRouter.ts';

  // 使用微应用路由器
  const { currentRoute, isInMicroApp, push, back } = useMicroAppRouter();

  // 组件挂载时记录加载时间
  onMounted(() => {
    console.log('Example页面已加载，微应用路由状态:', currentRoute.value);
  });

  // 编程式导航方法
  const navigateToUser = () => {
    push('/user');
    ElMessage.success('正在跳转到用户页面...');
  };

  const navigateToDashboard = () => {
    push('/dashboard');
    ElMessage.success('正在跳转到仪表盘...');
  };

  const navigateToSettings = () => {
    push('/settings');
    ElMessage.success('正在跳转到设置页面...');
  };

  const navigateBack = () => {
    back();
    ElMessage.info('返回上一页...');
  };
</script>

<style scoped lang="less">
  .example-page {
    padding: 20px;

    .example-card {
      .example-content {
        .route-demo {
          margin-top: 30px;

          h3 {
            margin: 0 0 20px 0;
            color: #333;
          }

          .demo-card {
            height: 100%;

            .demo-actions {
              .action-item {
                margin-bottom: 15px;

                &:last-child {
                  margin-bottom: 0;
                }

                .el-button {
                  width: 100%;

                  i {
                    margin-right: 8px;
                  }
                }
              }
            }
          }
        }
      }
    }
  }
</style>
