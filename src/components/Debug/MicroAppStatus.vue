<script setup lang="ts">
  import { computed } from 'vue';
  import { useMicroAppStore } from '@/store/modules/microApp.ts';

  const useMicroApp = useMicroAppStore();

  const currentInstance = computed(() => useMicroApp.getCurrentMicroApp);
</script>

<template>
  <div class="micro-app-status">
    <el-card class="status-card" size="small">
      <template #header>
        <div class="card-header">
          <i class="fa-solid fa-info-circle"></i>
          <span>微应用状态</span>
        </div>
      </template>

      <div class="status-content">
        <div class="current-info">
          <h4>当前微应用</h4>
          <div class="info-item">
            <span class="label">ID:</span>
            <el-tag size="small" type="primary">
              {{ currentInstance?.id }}
            </el-tag>
          </div>
          <div class="info-item">
            <span class="label">标题:</span>
            <span>{{ currentInstance?.title }}</span>
          </div>
          <div class="info-item">
            <span class="label">信息:</span>
            <span>{{ currentInstance }}</span>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="less">
  .micro-app-status {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 9999;
    max-width: 300px;

    .status-card {
      .card-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: bold;

        i {
          color: #409eff;
        }
      }

      .status-content {
        .current-info,
        .history-info {
          margin-bottom: 15px;

          h4 {
            margin: 0 0 8px 0;
            font-size: 13px;
            color: #333;
            border-bottom: 1px solid #eee;
            padding-bottom: 4px;
          }

          .info-item {
            display: flex;
            align-items: center;
            margin-bottom: 6px;
            font-size: 12px;

            .label {
              min-width: 60px;
              color: #666;
              font-weight: 500;
            }

            code {
              background: #f5f5f5;
              padding: 2px 4px;
              border-radius: 2px;
              font-size: 11px;
              color: #e96900;
            }
          }
        }

        .history-list {
          .history-item {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 4px;
            font-size: 11px;

            .history-title {
              flex: 1;
              color: #666;
            }

            .history-time {
              color: #999;
              font-size: 10px;
            }
          }
        }
      }
    }

    // 响应式设计
    @media (max-width: 768px) {
      position: relative;
      top: auto;
      right: auto;
      margin: 10px;
      max-width: none;
    }
  }
</style>
