<template>
  <div class="custom-analytics">
    <div class="analytics-header">
      <h1>📈 数据分析</h1>
      <p class="subtitle">自定义菜单系统的数据分析演示页面</p>
    </div>

    <div class="analytics-content">
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon">🎯</div>
          <div class="metric-value">{{ metricsData.menuLoadTime }}ms</div>
          <div class="metric-label">菜单加载时间</div>
        </div>

        <div class="metric-card">
          <div class="metric-icon">📋</div>
          <div class="metric-value">{{ metricsData.totalMenus }}</div>
          <div class="metric-label">菜单项总数</div>
        </div>

        <div class="metric-card">
          <div class="metric-icon">🔧</div>
          <div class="metric-value">{{ metricsData.customMenus }}</div>
          <div class="metric-label">自定义菜单</div>
        </div>

        <div class="metric-card">
          <div class="metric-icon">⚡</div>
          <div class="metric-value">{{ metricsData.performance }}%</div>
          <div class="metric-label">性能提升</div>
        </div>
      </div>

      <div class="charts-section">
        <div class="chart-container">
          <h3>菜单系统重构前后对比</h3>
          <div class="comparison-chart">
            <div class="chart-item">
              <div class="chart-bar old-system" :style="{ height: '100%' }">
                <div class="bar-label">重构前</div>
                <div class="bar-value">复杂的远程加载</div>
              </div>
            </div>
            <div class="chart-item">
              <div class="chart-bar new-system" :style="{ height: '60%' }">
                <div class="bar-label">重构后</div>
                <div class="bar-value">简洁的 Props 传递</div>
              </div>
            </div>
          </div>
        </div>

        <div class="features-list">
          <h3>新菜单系统特性</h3>
          <div class="feature-items">
            <div class="feature-item">
              <span class="feature-icon">✨</span>
              <span class="feature-text">支持通过 MicroAppPage 的 menus 属性传入菜单</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🎯</span>
              <span class="feature-text">移除复杂的远程菜单加载逻辑</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🔧</span>
              <span class="feature-text">menuData.ts 可当作业务文件灵活替换</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🚀</span>
              <span class="feature-text">开发者完全控制菜单加载机制</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">📱</span>
              <span class="feature-text">支持动态菜单和权限控制</span>
            </div>
          </div>
        </div>
      </div>

      <div class="params-section">
        <h3>当前页面参数</h3>
        <div class="params-display">
          <div class="param-item">
            <strong>路由路径：</strong> 
            <span class="param-value">{{ $route.path }}</span>
          </div>
          <div class="param-item">
            <strong>数据源：</strong> 
            <span class="param-value">{{ pageParams.dataSource || 'custom' }}</span>
          </div>
          <div class="param-item">
            <strong>刷新间隔：</strong> 
            <span class="param-value">{{ pageParams.refreshInterval || 30000 }}ms</span>
          </div>
          <div class="param-item">
            <strong>主题模式：</strong> 
            <span class="param-value">{{ pageParams.theme || 'light' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue';
  import { useRoute } from 'vue-router';

  const route = useRoute();

  // 获取页面参数
  const pageParams = computed(() => {
    return route.query || {};
  });

  // 模拟指标数据
  const metricsData = ref({
    menuLoadTime: 0,
    totalMenus: 3,
    customMenus: 3,
    performance: 0
  });

  // 模拟数据加载
  onMounted(() => {
    // 模拟菜单加载时间
    const startTime = Date.now();
    setTimeout(() => {
      metricsData.value.menuLoadTime = Date.now() - startTime;
      metricsData.value.performance = Math.floor(Math.random() * 30) + 40; // 40-70% 提升
    }, 100);
  });
</script>

<style scoped lang="less">
  .custom-analytics {
    padding: 24px;
    background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
    min-height: 100vh;
    color: white;

    .analytics-header {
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

    .analytics-content {
      max-width: 1200px;
      margin: 0 auto;

      .metrics-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-bottom: 40px;

        .metric-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 12px;
          padding: 24px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: transform 0.3s ease;

          &:hover {
            transform: translateY(-5px);
          }

          .metric-icon {
            font-size: 2rem;
            margin-bottom: 12px;
          }

          .metric-value {
            font-size: 2rem;
            font-weight: bold;
            margin-bottom: 8px;
            color: #4fc3f7;
          }

          .metric-label {
            font-size: 0.9rem;
            opacity: 0.8;
          }
        }
      }

      .charts-section {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 30px;
        margin-bottom: 40px;

        .chart-container {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 12px;
          padding: 24px;
          border: 1px solid rgba(255, 255, 255, 0.2);

          h3 {
            margin-top: 0;
            margin-bottom: 20px;
            color: #4fc3f7;
          }

          .comparison-chart {
            display: flex;
            height: 200px;
            align-items: flex-end;
            gap: 20px;

            .chart-item {
              flex: 1;
              height: 100%;
              position: relative;

              .chart-bar {
                border-radius: 8px 8px 0 0;
                position: relative;
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                padding: 10px;
                transition: all 0.3s ease;

                &.old-system {
                  background: linear-gradient(to top, #ff6b6b, #ff8787);
                }

                &.new-system {
                  background: linear-gradient(to top, #4ecdc4, #44a08d);
                }

                .bar-label {
                  font-weight: bold;
                  margin-bottom: 8px;
                }

                .bar-value {
                  font-size: 0.8rem;
                  opacity: 0.9;
                  text-align: center;
                }
              }
            }
          }
        }

        .features-list {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 12px;
          padding: 24px;
          border: 1px solid rgba(255, 255, 255, 0.2);

          h3 {
            margin-top: 0;
            margin-bottom: 20px;
            color: #4fc3f7;
          }

          .feature-items {
            .feature-item {
              display: flex;
              align-items: center;
              margin-bottom: 12px;
              padding: 8px 0;

              .feature-icon {
                font-size: 1.2rem;
                margin-right: 12px;
                width: 24px;
              }

              .feature-text {
                line-height: 1.5;
              }
            }
          }
        }
      }

      .params-section {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border-radius: 12px;
        padding: 24px;
        border: 1px solid rgba(255, 255, 255, 0.2);

        h3 {
          margin-top: 0;
          margin-bottom: 20px;
          color: #4fc3f7;
        }

        .params-display {
          .param-item {
            display: flex;
            align-items: center;
            margin-bottom: 12px;
            padding: 8px 0;

            strong {
              width: 120px;
              color: #ffeb3b;
            }

            .param-value {
              background: rgba(0, 0, 0, 0.3);
              padding: 4px 12px;
              border-radius: 6px;
              font-family: 'Fira Code', Monaco, monospace;
              border: 1px solid rgba(255, 255, 255, 0.2);
            }
          }
        }
      }
    }
  }

  @media (max-width: 768px) {
    .custom-analytics {
      padding: 16px;

      .analytics-header h1 {
        font-size: 2rem;
      }

      .charts-section {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .metrics-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  }
</style>