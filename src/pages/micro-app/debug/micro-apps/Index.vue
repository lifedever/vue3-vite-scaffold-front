<template>
  <div class="micro-apps-debug">
    <el-card>
      <template #header>
        <h2>🔧 微应用加载测试</h2>
      </template>

      <div class="debug-content">
        <el-alert
          title="相对路径微应用调试"
          type="info"
          :closable="false"
          show-icon
          style="margin-bottom: 20px"
        >
          <p>这个页面用于测试和调试相对路径微应用的加载机制。</p>
        </el-alert>

        <div class="test-sections">
          <div class="test-section">
            <h3>📋 支持的相对路径映射</h3>
            <el-table :data="supportedPaths" style="width: 100%" border>
              <el-table-column prop="path" label="相对路径" width="200" />
              <el-table-column prop="component" label="组件路径" />
              <el-table-column prop="description" label="描述" width="200" />
              <el-table-column label="测试" width="120">
                <template #default="scope">
                  <el-button
                    size="small"
                    @click="testPath(scope.row.path)"
                    type="primary"
                  >
                    测试加载
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>

          <div class="test-section" style="margin-top: 30px">
            <h3>🎯 微应用菜单测试</h3>
            <div class="menu-test-grid">
              <el-card
                v-for="menu in microAppMenus"
                :key="menu.id"
                class="menu-test-card"
                :class="{ 'relative-path': isRelativePath(menu.url) }"
              >
                <template #header>
                  <div class="menu-header">
                    <i :class="menu.icon"></i>
                    <span>{{ menu.title }}</span>
                  </div>
                </template>

                <div class="menu-info">
                  <p>
                    <strong>ID:</strong>
                    {{ menu.id }}
                  </p>
                  <p>
                    <strong>URL:</strong>
                    {{ menu.url }}
                  </p>
                  <p>
                    <strong>类型:</strong>
                    <el-tag
                      :type="isRelativePath(menu.url) ? 'success' : 'warning'"
                    >
                      {{ isRelativePath(menu.url) ? '相对路径' : '外部URL' }}
                    </el-tag>
                  </p>
                  <p>
                    <strong>描述:</strong>
                    {{ menu.meta?.description }}
                  </p>

                  <div class="menu-actions">
                    <el-button
                      @click="openInMicroApp(menu.id)"
                      type="primary"
                      size="small"
                    >
                      在微应用中打开
                    </el-button>
                    <el-button
                      v-if="isRelativePath(menu.url)"
                      @click="testComponentLoad(menu.url!)"
                      type="success"
                      size="small"
                    >
                      测试组件加载
                    </el-button>
                  </div>
                </div>
              </el-card>
            </div>
          </div>

          <div class="test-section" style="margin-top: 30px">
            <h3>📊 加载测试结果</h3>
            <el-table :data="testResults" style="width: 100%" border>
              <el-table-column prop="path" label="路径" width="200" />
              <el-table-column prop="status" label="状态" width="100">
                <template #default="scope">
                  <el-tag
                    :type="
                      scope.row.status === 'success' ? 'success' : 'danger'
                    "
                  >
                    {{ scope.row.status === 'success' ? '成功' : '失败' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="message" label="结果信息" />
              <el-table-column prop="timestamp" label="测试时间" width="180" />
            </el-table>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  // 移除对全局菜单的依赖，调试页面应该提供自己的菜单数据或从 props 接收
  import type { MenuItem } from '@/config/micro/menu';

  const router = useRouter();

  // 支持的路径映射
  const supportedPaths = ref([
    {
      path: '/dashboard',
      component: 'pages/dashboard/Index.vue',
      description: '仪表盘页面',
    },
    {
      path: '/user',
      component: 'pages/user/Index.vue',
      description: '用户管理页面',
    },
    {
      path: '/settings',
      component: 'pages/settings/Index.vue',
      description: '系统设置页面',
    },
    {
      path: '/example',
      component: 'pages/example/Index.vue',
      description: '示例页面',
    },
    {
      path: '/demo/auto-routes',
      component: 'pages/demo/auto-routes/Index.vue',
      description: '自动路由演示',
    },
    {
      path: '/demo/micro-frontend',
      component: 'pages/demo/micro-frontend/Index.vue',
      description: '微前端演示',
    },
  ]);

  // 微应用菜单
  const microAppMenus = ref<MenuItem[]>([]);

  // 测试结果
  const testResults = ref<
    Array<{
      path: string;
      status: 'success' | 'error';
      message: string;
      timestamp: string;
    }>
  >([]);

  // 判断是否为相对路径
  const isRelativePath = (url?: string) => {
    return (
      url?.startsWith('/') && !url.startsWith('//') && !url.includes('://')
    );
  };

  // 创建示例菜单数据用于调试
  onMounted(async () => {
    try {
      // 调试页面应该自己定义示例菜单数据，而不是依赖全局菜单
      microAppMenus.value = [
        {
          id: 'debug-example',
          title: '调试示例',
          icon: 'fa-solid fa-bug',
          path: '/micro-app/debug/example',
          url: '/micro-app/debug/example',
          meta: {
            isMicroApp: true,
            description: '调试页面示例',
            requireAuth: false,
            hidden: false,
            params: { debug: true }
          }
        }
      ];
      console.log('🔧 调试页面: 使用内置示例菜单数据');
    } catch (error) {
      console.error('初始化调试菜单失败:', error);
    }
  });

  // 测试路径加载
  const testPath = async (path: string) => {
    const timestamp = new Date().toLocaleString();

    try {
      // 模拟组件加载测试
      const routeMap: Record<string, any> = {
        '/user': () => import('@/pages/user/Index.vue'),
        '/example': () => import('@/pages/micro-app/example/Index.vue'),
        '/demo/auto-routes': () =>
          import('@/pages/micro-app/demo/auto-routes/Index.vue'),
        '/demo/micro-frontend': () =>
          import('@/pages/micro-app/demo/micro-frontend/Index.vue'),
      };

      const componentLoader = routeMap[path];
      if (componentLoader) {
        await componentLoader();
        testResults.value.unshift({
          path,
          status: 'success',
          message: '组件加载成功',
          timestamp,
        });
      } else {
        testResults.value.unshift({
          path,
          status: 'error',
          message: '未找到组件映射',
          timestamp,
        });
      }
    } catch (error) {
      testResults.value.unshift({
        path,
        status: 'error',
        message: `加载失败: ${error}`,
        timestamp,
      });
    }
  };

  // 测试组件加载
  const testComponentLoad = (url: string) => {
    testPath(url);
  };

  // 在微应用中打开
  const openInMicroApp = (menuId: string) => {
    router.push(`/micro-app/system?app=${menuId}`);
  };
</script>

<style scoped lang="less">
  .micro-apps-debug {
    padding: 20px;

    .debug-content {
      .test-section {
        h3 {
          margin: 0 0 15px 0;
          color: #333;
        }

        .menu-test-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;

          .menu-test-card {
            &.relative-path {
              border-color: #67c23a;
            }

            .menu-header {
              display: flex;
              align-items: center;
              gap: 8px;

              i {
                color: #409eff;
              }
            }

            .menu-info {
              p {
                margin: 8px 0;
                font-size: 14px;
              }

              .menu-actions {
                margin-top: 15px;
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
              }
            }
          }
        }
      }
    }
  }
</style>
