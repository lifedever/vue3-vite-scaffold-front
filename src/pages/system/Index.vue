<script setup lang="ts">
  import { ref, reactive } from 'vue';
  import BaseLayout from '@/components/Layout/BaseLayout.vue';

  const systemInfo = ref({
    version: '1.0.0',
    buildTime: '2025-08-20 15:30:00',
    environment: 'development',
    nodeVersion: 'v18.17.0',
    vueVersion: '3.4.21'
  });

  const configForm = reactive({
    siteName: 'Vue3 微前端框架',
    siteDescription: '基于Vue3 + TypeScript + Vite的微前端框架',
    theme: 'light',
    language: 'zh-CN',
    enableCache: true,
    enableLog: true
  });

  const handleSaveConfig = () => {
    console.log('保存系统配置:', configForm);
  };

  const handleClearCache = () => {
    console.log('清除缓存');
  };

  const handleExportLogs = () => {
    console.log('导出日志');
  };
</script>

<template>
  <base-layout>
    <template v-slot:mainHead>
      <div style="font-size: 16px">
        <span>系统管理</span>
      </div>
    </template>
    
    <div class="system-management">
      <!-- 子路由占位符 -->
      <el-row>
        <el-col>
          <router-view />
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <!-- 系统信息 -->
        <el-col :span="12">
          <el-card title="系统信息">
            <div class="info-item">
              <span class="label">系统版本：</span>
              <span class="value">{{ systemInfo.version }}</span>
            </div>
            <div class="info-item">
              <span class="label">构建时间：</span>
              <span class="value">{{ systemInfo.buildTime }}</span>
            </div>
            <div class="info-item">
              <span class="label">运行环境：</span>
              <el-tag :type="systemInfo.environment === 'production' ? 'success' : 'warning'">
                {{ systemInfo.environment }}
              </el-tag>
            </div>
            <div class="info-item">
              <span class="label">Node版本：</span>
              <span class="value">{{ systemInfo.nodeVersion }}</span>
            </div>
            <div class="info-item">
              <span class="label">Vue版本：</span>
              <span class="value">{{ systemInfo.vueVersion }}</span>
            </div>
          </el-card>
        </el-col>

        <!-- 系统配置 -->
        <el-col :span="12">
          <el-card title="系统配置">
            <el-form :model="configForm" label-width="100px">
              <el-form-item label="站点名称">
                <el-input v-model="configForm.siteName" />
              </el-form-item>
              <el-form-item label="站点描述">
                <el-input v-model="configForm.siteDescription" type="textarea" :rows="2" />
              </el-form-item>
              <el-form-item label="主题">
                <el-select v-model="configForm.theme">
                  <el-option label="浅色主题" value="light" />
                  <el-option label="深色主题" value="dark" />
                </el-select>
              </el-form-item>
              <el-form-item label="语言">
                <el-select v-model="configForm.language">
                  <el-option label="简体中文" value="zh-CN" />
                  <el-option label="English" value="en-US" />
                </el-select>
              </el-form-item>
              <el-form-item label="启用缓存">
                <el-switch v-model="configForm.enableCache" />
              </el-form-item>
              <el-form-item label="启用日志">
                <el-switch v-model="configForm.enableLog" />
              </el-form-item>
            </el-form>
          </el-card>
        </el-col>
      </el-row>

      <!-- 系统操作 -->
      <el-card title="系统操作" style="margin-top: 20px;">
        <div class="operation-buttons">
          <el-button type="primary" @click="handleSaveConfig">保存配置</el-button>
          <el-button type="warning" @click="handleClearCache">清除缓存</el-button>
          <el-button type="info" @click="handleExportLogs">导出日志</el-button>
        </div>
      </el-card>

      <!-- 路由信息 -->
      <div class="info-section">
        <el-alert
          title="嵌套路由示例"
          type="error"
          description="这是系统管理页面，路径：src/pages/system/Index.vue，对应路由：/system。子路由会在上方的 router-view 中渲染。"
          show-icon
          :closable="false">
        </el-alert>
      </div>
    </div>
  </base-layout>
</template>

<style scoped lang="less">
.system-management {
  padding: 20px;

  .info-item {
    display: flex;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    .label {
      font-weight: 500;
      color: #333;
      min-width: 80px;
    }

    .value {
      color: #666;
    }
  }

  .operation-buttons {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
  }

  .info-section {
    margin-top: 20px;
  }
}
</style>
