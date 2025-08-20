<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import BaseLayout from '@/components/Layout/BaseLayout.vue';

  const stats = ref([
    { title: '总用户数', value: '1,234', icon: 'user', color: '#409EFF' },
    { title: '今日访问', value: '567', icon: 'view', color: '#67C23A' },
    { title: '订单数量', value: '89', icon: 'shopping-cart', color: '#E6A23C' },
    { title: '收入', value: '¥12,345', icon: 'money', color: '#F56C6C' }
  ]);

  const chartData = ref({
    labels: ['一月', '二月', '三月', '四月', '五月', '六月'],
    datasets: [{
      label: '访问量',
      data: [65, 59, 80, 81, 56, 55],
      backgroundColor: 'rgba(64, 158, 255, 0.2)',
      borderColor: 'rgba(64, 158, 255, 1)',
      borderWidth: 2
    }]
  });

  onMounted(() => {
    console.log('仪表盘页面已加载');
  });
</script>

<template>
  <base-layout>
    <template v-slot:mainHead>
      <div style="font-size: 16px">
        <span>仪表盘</span>
      </div>
    </template>
    
    <div class="dashboard">
      <div class="stats-grid">
        <el-card v-for="stat in stats" :key="stat.title" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" :style="{ backgroundColor: stat.color }">
              <el-icon size="24">
                <component :is="stat.icon" />
              </el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-title">{{ stat.title }}</div>
            </div>
          </div>
        </el-card>
      </div>

      <div class="charts-section">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-card title="访问趋势">
              <div class="chart-placeholder">
                <div class="chart-content">
                  <h3>访问趋势图</h3>
                  <p>这里可以集成 ECharts 或其他图表库</p>
                  <div class="mock-chart">
                    <div v-for="(value, index) in chartData.datasets[0].data" 
                         :key="index" 
                         class="chart-bar"
                         :style="{ height: value + 'px', backgroundColor: chartData.datasets[0].borderColor }">
                    </div>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="12">
            <el-card title="最新动态">
              <div class="activity-list">
                <div class="activity-item">
                  <el-icon color="#409EFF"><user /></el-icon>
                  <span>新用户注册：张三</span>
                  <span class="time">2分钟前</span>
                </div>
                <div class="activity-item">
                  <el-icon color="#67C23A"><shopping-cart /></el-icon>
                  <span>新订单：#12345</span>
                  <span class="time">5分钟前</span>
                </div>
                <div class="activity-item">
                  <el-icon color="#E6A23C"><message /></el-icon>
                  <span>新消息：系统通知</span>
                  <span class="time">10分钟前</span>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <div class="info-section">
        <el-alert
          title="约定大于配置"
          type="success"
          description="这个页面是通过自动路由生成的，文件路径：src/pages/dashboard/Index.vue，对应路由：/pages/dashboard"
          show-icon
          :closable="false">
        </el-alert>
      </div>
    </div>
  </base-layout>
</template>

<style scoped lang="less">
.dashboard {
  padding: 20px;

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 30px;

    .stat-card {
      .stat-content {
        display: flex;
        align-items: center;
        gap: 15px;

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .stat-info {
          .stat-value {
            font-size: 24px;
            font-weight: bold;
            color: #333;
            margin-bottom: 5px;
          }

          .stat-title {
            font-size: 14px;
            color: #666;
          }
        }
      }
    }
  }

  .charts-section {
    margin-bottom: 30px;

    .chart-placeholder {
      height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;

      .chart-content {
        text-align: center;

        h3 {
          margin-bottom: 10px;
          color: #333;
        }

        p {
          color: #666;
          margin-bottom: 20px;
        }

        .mock-chart {
          display: flex;
          align-items: end;
          justify-content: center;
          gap: 10px;
          height: 100px;

          .chart-bar {
            width: 20px;
            border-radius: 2px 2px 0 0;
            transition: all 0.3s;

            &:hover {
              opacity: 0.8;
            }
          }
        }
      }
    }

    .activity-list {
      .activity-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 0;
        border-bottom: 1px solid #f0f0f0;

        &:last-child {
          border-bottom: none;
        }

        .time {
          margin-left: auto;
          font-size: 12px;
          color: #999;
        }
      }
    }
  }

  .info-section {
    margin-top: 20px;
  }
}
</style>
