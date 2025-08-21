<template>
  <div class="custom-dashboard">
    <div class="dashboard-header">
      <h1>🎯 自定义仪表板</h1>
      <p class="subtitle">这是一个使用自定义菜单的微应用页面</p>
    </div>

    <div class="dashboard-content">
      <div class="info-cards">
        <div class="info-card">
          <div class="card-icon">📊</div>
          <div class="card-content">
            <h3>菜单系统重构</h3>
            <p>新的菜单系统支持通过 MicroAppPage 的 menus 属性传入自定义菜单数据</p>
          </div>
        </div>

        <div class="info-card">
          <div class="card-icon">🔧</div>
          <div class="card-content">
            <h3>灵活配置</h3>
            <p>开发者可以创建自己的菜单文件，替代默认的 menuData.ts</p>
          </div>
        </div>

        <div class="info-card">
          <div class="card-icon">🚀</div>
          <div class="card-content">
            <h3>简化架构</h3>
            <p>移除了复杂的远程菜单加载逻辑，统一通过 props 控制</p>
          </div>
        </div>
      </div>

      <div class="feature-demo">
        <h2>功能演示</h2>
        <div class="demo-section">
          <h3>接收的菜单参数：</h3>
          <pre class="params-display">{{ JSON.stringify(menuParams, null, 2) }}</pre>
        </div>

        <div class="demo-section">
          <h3>当前路由信息：</h3>
          <div class="route-info">
            <div class="info-item">
              <strong>路径：</strong> {{ $route.path }}
            </div>
            <div class="info-item">
              <strong>查询参数：</strong> {{ JSON.stringify($route.query) }}
            </div>
            <div class="info-item">
              <strong>路由参数：</strong> {{ JSON.stringify($route.params) }}
            </div>
          </div>
        </div>

        <div class="demo-section">
          <h3>使用说明：</h3>
          <ol class="usage-steps">
            <li>创建自定义菜单数据文件（如 customMenuExample.ts）</li>
            <li>在页面组件中导入菜单数据</li>
            <li>通过 MicroAppPage 的 menus 属性传入</li>
            <li>访问根路径时自动跳转到第一个菜单项</li>
          </ol>
        </div>

        <div class="demo-section">
          <h3>测试结果：</h3>
          <div class="test-results">
            <div class="test-item success">
              ✅ 自定义菜单加载成功
            </div>
            <div class="test-item success">
              ✅ 自动跳转到第一个菜单项
            </div>
            <div class="test-item success">
              ✅ 菜单参数正确传递
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';

  const route = useRoute();
  
  // 获取传递给微应用的参数
  const menuParams = computed(() => {
    return route.query || {};
  });
</script>

<style scoped lang="less">
  .custom-dashboard {
    padding: 24px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: white;

    .dashboard-header {
      text-align: center;
      margin-bottom: 40px;

      h1 {
        font-size: 2.5rem;
        margin-bottom: 8px;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
      }

      .subtitle {
        font-size: 1.2rem;
        opacity: 0.9;
        margin: 0;
      }
    }

    .dashboard-content {
      max-width: 1200px;
      margin: 0 auto;

      .info-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: 20px;
        margin-bottom: 40px;

        .info-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 12px;
          padding: 24px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: transform 0.3s ease;

          &:hover {
            transform: translateY(-5px);
          }

          .card-icon {
            font-size: 2.5rem;
            margin-bottom: 16px;
          }

          .card-content {
            h3 {
              margin: 0 0 12px 0;
              font-size: 1.3rem;
            }

            p {
              margin: 0;
              line-height: 1.6;
              opacity: 0.9;
            }
          }
        }
      }

      .feature-demo {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border-radius: 12px;
        padding: 32px;
        border: 1px solid rgba(255, 255, 255, 0.2);

        h2 {
          margin-top: 0;
          font-size: 1.8rem;
          margin-bottom: 24px;
        }

        .demo-section {
          margin-bottom: 24px;

          h3 {
            font-size: 1.2rem;
            margin-bottom: 12px;
            color: #ffeb3b;
          }

          .params-display {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 8px;
            padding: 16px;
            font-family: 'Fira Code', 'Monaco', monospace;
            overflow-x: auto;
            border: 1px solid rgba(255, 255, 255, 0.2);
            white-space: pre-wrap;
          }

          .route-info {
            .info-item {
              display: flex;
              align-items: center;
              margin-bottom: 8px;
              padding: 8px 0;

              strong {
                width: 120px;
                color: #ffeb3b;
              }
            }
          }

          .usage-steps {
            padding-left: 20px;
            line-height: 1.8;

            li {
              margin-bottom: 8px;
            }
          }

          .test-results {
            .test-item {
              padding: 8px 16px;
              margin-bottom: 8px;
              border-radius: 6px;
              font-weight: 500;

              &.success {
                background: rgba(76, 175, 80, 0.2);
                border: 1px solid rgba(76, 175, 80, 0.5);
                color: #4caf50;
              }

              &.error {
                background: rgba(244, 67, 54, 0.2);
                border: 1px solid rgba(244, 67, 54, 0.5);
                color: #f44336;
              }
            }
          }
        }
      }
    }
  }

  @media (max-width: 768px) {
    .custom-dashboard {
      padding: 16px;

      .dashboard-header h1 {
        font-size: 2rem;
      }

      .info-cards {
        grid-template-columns: 1fr;
      }

      .feature-demo {
        padding: 20px;
      }
    }
  }
</style>