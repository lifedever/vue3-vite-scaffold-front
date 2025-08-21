<template>
  <div class="auto-routes-demo">
    <div class="demo-content">
      <!-- 功能介绍 -->
      <el-card class="intro-card">
        <template #header>
          <h2>🚀 自动路由生成器</h2>
        </template>

        <div class="intro-content">
          <el-alert title="功能概述" type="info" :closable="false" show-icon>
            <p>
              自动路由生成器可以根据文件系统结构自动生成Vue
              Router路由配置，支持嵌套路由和动态参数。
            </p>
          </el-alert>

          <div class="features">
            <h3>✨ 主要特性</h3>
            <ul>
              <li>
                <strong>约定优于配置</strong>
                ：基于文件夹结构自动生成路由
              </li>
              <li>
                <strong>动态参数支持</strong>
                ：下划线文件夹自动转换为路由参数
              </li>
              <li>
                <strong>嵌套路由</strong>
                ：支持任意深度的路由嵌套
              </li>
              <li>
                <strong>智能命名</strong>
                ：自动生成语义化的路由名称
              </li>
              <li>
                <strong>TypeScript支持</strong>
                ：完整的类型定义
              </li>
            </ul>
          </div>
        </div>
      </el-card>

      <!-- 路由规则 -->
      <el-card class="rules-card">
        <template #header>
          <h3>📋 路由生成规则</h3>
        </template>

        <el-table :data="routeRules" style="width: 100%" border>
          <el-table-column
            prop="filePattern"
            label="文件路径模式"
            width="300"
          />
          <el-table-column prop="routePath" label="生成路由" width="250" />
          <el-table-column prop="routeName" label="路由名称" width="200" />
          <el-table-column prop="description" label="说明" />
        </el-table>
      </el-card>

      <!-- 实际示例 -->
      <el-card class="examples-card">
        <template #header>
          <h3>🎯 实际示例</h3>
        </template>

        <div class="examples-grid">
          <div class="example-section">
            <h4>普通路由</h4>
            <div class="example-items">
              <div
                class="example-item"
                v-for="example in normalExamples"
                :key="example.path"
              >
                <div class="example-path">{{ example.file }}</div>
                <div class="example-arrow">→</div>
                <div class="example-route">{{ example.route }}</div>
                <el-button
                  size="small"
                  @click="testRoute(example.path)"
                  type="primary"
                >
                  测试
                </el-button>
              </div>
            </div>
          </div>

          <div class="example-section">
            <h4>动态路由</h4>
            <div class="example-items">
              <div
                class="example-item"
                v-for="example in dynamicExamples"
                :key="example.path"
              >
                <div class="example-path">{{ example.file }}</div>
                <div class="example-arrow">→</div>
                <div class="example-route">{{ example.route }}</div>
                <el-button
                  size="small"
                  @click="testRoute(example.path)"
                  type="success"
                >
                  测试
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </el-card>

      <!-- 配置说明 -->
      <el-card class="config-card">
        <template #header>
          <h3>⚙️ 配置说明</h3>
        </template>

        <div class="config-content">
          <el-tabs v-model="activeTab">
            <el-tab-pane label="基础配置" name="basic">
              <pre><code>{{ basicConfig }}</code></pre>
            </el-tab-pane>
            <el-tab-pane label="高级配置" name="advanced">
              <pre><code>{{ advancedConfig }}</code></pre>
            </el-tab-pane>
            <el-tab-pane label="使用示例" name="usage">
              <pre><code>{{ usageExample }}</code></pre>
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const activeTab = ref('basic');

  // 路由规则数据
  const routeRules = ref([
    {
      filePattern: 'pages/system/Index.vue',
      routePath: '/system',
      routeName: 'Route_System',
      description: '普通路由',
    },
    {
      filePattern: 'pages/system/comp/Index.vue',
      routePath: '/system/comp',
      routeName: 'Route_System_Comp',
      description: '嵌套路由',
    },
    {
      filePattern: 'pages/system/_id/Index.vue',
      routePath: '/system/:id',
      routeName: 'Route_System_Id',
      description: '单参数动态路由',
    },
    {
      filePattern: 'pages/system/_id/_name/Index.vue',
      routePath: '/system/:id/:name',
      routeName: 'Route_System_Id_Name',
      description: '多参数动态路由',
    },
    {
      filePattern: 'pages/system/_id/_name/config/Index.vue',
      routePath: '/system/:id/:name/config',
      routeName: 'Route_System_Id_Name_Config',
      description: '混合路由（参数+静态段）',
    },
  ]);

  // 普通路由示例
  const normalExamples = ref([
    { file: 'pages/system/Index.vue', route: '/system', path: '/system' },
    {
      file: 'pages/system/comp/Index.vue',
      route: '/system/comp',
      path: '/system/comp',
    },
    { file: 'pages/user/Index.vue', route: '/user', path: '/user' },
  ]);

  // 动态路由示例
  const dynamicExamples = ref([
    {
      file: 'pages/system/_id/Index.vue',
      route: '/system/:id',
      path: '/system/123',
    },
    {
      file: 'pages/system/_id/_name/Index.vue',
      route: '/system/:id/:name',
      path: '/system/456/user-module',
    },
    {
      file: 'pages/system/_id/_name/config/Index.vue',
      route: '/system/:id/:name/config',
      path: '/system/789/admin/config',
    },
  ]);

  // 配置代码示例
  const basicConfig = `// 基础配置
export interface AutoRouteConfig {
  routePrefix: string;        // 路由前缀
  excludeDirs: string[];      // 排除目录
  includeIndex: boolean;      // 是否包含index路由
}

const config: AutoRouteConfig = {
  routePrefix: '',
  excludeDirs: ['components', 'layouts'],
  includeIndex: true
};`;

  const advancedConfig = `// 高级配置
export interface AutoRouteInfo {
  name: string;
  path: string;
  component: () => Promise<any>;
  meta?: {
    title?: string;
    requireAuth?: boolean;
    dynamicSegments?: string[];  // 动态参数段
  };
}`;

  const usageExample = `// 使用示例
import { AutoRouteGenerator } from '@/router/autoRoutes';

const generator = new AutoRouteGenerator({
  routePrefix: 'Route_',
  excludeDirs: ['components', 'layouts', 'micro-app'],
  includeIndex: true
});

const routes = generator.generateRoutes();
console.log('生成的路由:', routes);`;

  const testRoute = (path: string) => {
    router.push(path);
  };
</script>

<style scoped lang="less">
  .auto-routes-demo {
    padding: 20px;

    .demo-content {
      display: flex;
      flex-direction: column;
      gap: 20px;

      .intro-card {
        .intro-content {
          .features {
            margin-top: 20px;

            h3 {
              margin: 0 0 10px 0;
              color: #333;
            }

            ul {
              margin: 0;
              padding-left: 20px;

              li {
                margin: 8px 0;
                line-height: 1.6;
              }
            }
          }
        }
      }

      .examples-card {
        .examples-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;

          .example-section {
            h4 {
              margin: 0 0 15px 0;
              color: #333;
              font-size: 16px;
            }

            .example-items {
              .example-item {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 10px;
                margin-bottom: 10px;
                background: #f8f9fa;
                border-radius: 6px;

                .example-path {
                  flex: 1;
                  font-family: 'Courier New', monospace;
                  font-size: 12px;
                  color: #666;
                }

                .example-arrow {
                  color: #409eff;
                  font-weight: bold;
                }

                .example-route {
                  flex: 1;
                  font-family: 'Courier New', monospace;
                  font-size: 12px;
                  color: #333;
                  font-weight: bold;
                }
              }
            }
          }
        }
      }

      .config-card {
        .config-content {
          pre {
            background: #f5f5f5;
            padding: 15px;
            border-radius: 6px;
            overflow-x: auto;

            code {
              font-family: 'Courier New', monospace;
              font-size: 13px;
              line-height: 1.5;
            }
          }
        }
      }
    }
  }
</style>
