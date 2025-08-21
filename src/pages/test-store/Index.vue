<script setup lang="ts">
  import { ref } from 'vue';
  import { useMicroApp } from '@/store/modules/microApp';

  const {
    currentInstance,
    isInMicroApp,
    currentAppId,
    setCurrentInstance,
    clearCurrentInstance,
    getHistory
  } = useMicroApp();

  // 测试菜单项
  const testMenuItem = {
    id: 'test-app',
    title: '测试微应用',
    icon: 'fa-solid fa-test',
    path: '/test',
    url: '/micro-app/test',
    meta: {
      isMicroApp: true,
      description: '测试微应用',
      requireAuth: false,
      hidden: false,
      params: { test: true }
    }
  };

  const testExternalMenuItem = {
    id: 'test-external',
    title: '测试外部应用',
    icon: 'fa-solid fa-external',
    path: '/external',
    url: 'https://www.baidu.com',
    meta: {
      isMicroApp: true,
      description: '测试外部应用',
      requireAuth: false,
      hidden: false,
      params: { external: true }
    }
  };

  const testSetInstance = () => {
    console.log('🧪 测试设置微应用实例');
    setCurrentInstance(testMenuItem, '/current/path');
  };

  const testSetExternalInstance = () => {
    console.log('🧪 测试设置外部微应用实例');
    setCurrentInstance(testExternalMenuItem, '/current/path');
  };

  const testClearInstance = () => {
    console.log('🧪 测试清空微应用实例');
    clearCurrentInstance();
  };

  const showHistory = () => {
    const history = getHistory();
    console.log('📋 历史记录:', history);
  };
</script>

<template>
  <div class="test-store-page">
    <h1>Pinia Store 测试页面</h1>
    
    <el-card class="test-card">
      <template #header>
        <h3>当前状态</h3>
      </template>
      
      <div class="status-info">
        <div class="info-item">
          <span class="label">是否在微应用中:</span>
          <el-tag :type="isInMicroApp ? 'success' : 'danger'">
            {{ isInMicroApp ? '是' : '否' }}
          </el-tag>
        </div>
        
        <div class="info-item">
          <span class="label">当前微应用ID:</span>
          <el-tag v-if="currentAppId" type="primary">{{ currentAppId }}</el-tag>
          <span v-else class="empty">无</span>
        </div>
        
        <div class="info-item" v-if="currentInstance">
          <span class="label">当前实例:</span>
          <pre>{{ JSON.stringify(currentInstance, null, 2) }}</pre>
        </div>
      </div>
    </el-card>

    <el-card class="test-card">
      <template #header>
        <h3>测试操作</h3>
      </template>
      
      <div class="test-buttons">
        <el-button type="primary" @click="testSetInstance">
          设置相对路径微应用
        </el-button>
        
        <el-button type="warning" @click="testSetExternalInstance">
          设置外部URL微应用
        </el-button>
        
        <el-button type="danger" @click="testClearInstance">
          清空微应用实例
        </el-button>
        
        <el-button type="info" @click="showHistory">
          显示历史记录
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="less">
.test-store-page {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;

  h1 {
    text-align: center;
    color: #333;
    margin-bottom: 30px;
  }

  .test-card {
    margin-bottom: 20px;

    .status-info {
      .info-item {
        display: flex;
        align-items: flex-start;
        margin-bottom: 15px;

        .label {
          min-width: 150px;
          font-weight: bold;
          color: #666;
        }

        .empty {
          color: #999;
          font-style: italic;
        }

        pre {
          background: #f5f5f5;
          padding: 10px;
          border-radius: 4px;
          font-size: 12px;
          max-width: 500px;
          overflow-x: auto;
        }
      }
    }

    .test-buttons {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
  }
}
</style>
