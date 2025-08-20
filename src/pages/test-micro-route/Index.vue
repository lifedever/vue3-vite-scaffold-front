<template>
  <div class="test-micro-route">
    <base-layout>
      <template v-slot:mainHead>
        <div style="font-size: 16px">
          <span>微应用路由测试页面</span>
        </div>
      </template>
      
      <el-card>
        <template #header>
          <h2>🧪 微应用路由系统测试</h2>
        </template>
        
        <div class="test-content">
          <el-alert
            title="测试说明"
            type="info"
            :closable="false"
            show-icon
            style="margin-bottom: 20px;"
          >
            <p>这个页面用于测试微应用内部路由跳转功能。</p>
            <p><strong>当前路径：</strong>{{ currentPath }}</p>
            <p><strong>微应用环境：</strong>{{ isInMicroApp ? '是' : '否' }}</p>
          </el-alert>
          
          <div class="test-buttons">
            <h3>路由跳转测试</h3>
            <div class="button-grid">
              <el-button @click="testNavigate('/user')" type="primary">
                跳转到用户页面
              </el-button>
              <el-button @click="testNavigate('/dashboard')" type="success">
                跳转到仪表盘
              </el-button>
              <el-button @click="testNavigate('/settings')" type="warning">
                跳转到设置页面
              </el-button>
              <el-button @click="testNavigate('/example')" type="info">
                跳转到示例页面
              </el-button>
            </div>
          </div>
          
          <div class="test-results" style="margin-top: 30px;">
            <h3>测试结果</h3>
            <el-table :data="testResults" style="width: 100%" border>
              <el-table-column prop="action" label="操作" width="200" />
              <el-table-column prop="result" label="结果" width="100">
                <template #default="scope">
                  <el-tag :type="scope.row.success ? 'success' : 'danger'">
                    {{ scope.row.success ? '成功' : '失败' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="message" label="详情" />
              <el-table-column prop="timestamp" label="时间" width="180" />
            </el-table>
          </div>
        </div>
      </el-card>
    </base-layout>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import BaseLayout from '@/components/Layout/BaseLayout.vue';
import { useMicroAppRouter } from '@/composables/useMicroAppRouter';

// 使用微应用路由器
const microAppRouter = useMicroAppRouter();

// 计算属性
const currentPath = computed(() => {
  return microAppRouter.currentRoute.value?.currentPath || '/test-micro-route';
});

const isInMicroApp = computed(() => {
  return microAppRouter.isInMicroApp;
});

// 测试结果
const testResults = ref<Array<{
  action: string;
  success: boolean;
  message: string;
  timestamp: string;
}>>([]);

// 组件挂载
onMounted(() => {
  console.log('测试页面已加载');
  console.log('微应用路由器状态:', microAppRouter);
  
  addTestResult('页面加载', true, `当前路径: ${currentPath.value}, 微应用环境: ${isInMicroApp.value}`);
});

// 测试导航
const testNavigate = (path: string) => {
  try {
    console.log(`测试导航到: ${path}`);
    
    if (microAppRouter.isInMicroApp) {
      microAppRouter.push(path);
      addTestResult(`导航到 ${path}`, true, '使用微应用路由器导航成功');
      ElMessage.success(`成功导航到 ${path}`);
    } else {
      addTestResult(`导航到 ${path}`, false, '不在微应用环境中，无法使用微应用路由器');
      ElMessage.warning('不在微应用环境中');
    }
  } catch (error) {
    console.error('导航失败:', error);
    addTestResult(`导航到 ${path}`, false, `导航失败: ${error}`);
    ElMessage.error(`导航失败: ${error}`);
  }
};

// 添加测试结果
const addTestResult = (action: string, success: boolean, message: string) => {
  testResults.value.unshift({
    action,
    success,
    message,
    timestamp: new Date().toLocaleString(),
  });
};
</script>

<style scoped lang="less">
.test-micro-route {
  padding: 20px;
  
  .test-content {
    .test-buttons {
      h3 {
        margin: 0 0 15px 0;
        color: #333;
      }
      
      .button-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 15px;
      }
    }
    
    .test-results {
      h3 {
        margin: 0 0 15px 0;
        color: #333;
      }
    }
  }
}
</style>
