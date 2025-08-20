<template>
  <div class="module-config-page">
    <base-layout>
      <template v-slot:mainHead>
        <div style="font-size: 16px">
          <span>模块配置 - {{ $route.params.id }}/{{ $route.params.name }}</span>
        </div>
      </template>
      
      <el-card>
        <template #header>
          <div class="card-header">
            <span>模块配置管理</span>
            <el-button size="small" @click="goBack">返回模块</el-button>
          </div>
        </template>
        
        <div class="config-content">
          <el-alert
            title="路由示例说明"
            type="success"
            :closable="false"
            show-icon
            style="margin-bottom: 20px;"
          >
            <p>这个页面展示了混合路由的使用：</p>
            <p><strong>文件路径：</strong>pages/system/_id/_name/config/Index.vue</p>
            <p><strong>生成路由：</strong>/system/:id/:name/config</p>
            <p><strong>路由名称：</strong>Route_System_Id_Name_Config</p>
          </el-alert>
          
          <el-form :model="configForm" label-width="120px">
            <el-form-item label="系统ID">
              <el-input v-model="configForm.systemId" disabled />
            </el-form-item>
            <el-form-item label="模块名称">
              <el-input v-model="configForm.moduleName" disabled />
            </el-form-item>
            <el-form-item label="配置名称">
              <el-input v-model="configForm.configName" placeholder="请输入配置名称" />
            </el-form-item>
            <el-form-item label="配置值">
              <el-input
                v-model="configForm.configValue"
                type="textarea"
                :rows="4"
                placeholder="请输入配置值"
              />
            </el-form-item>
            <el-form-item label="是否启用">
              <el-switch v-model="configForm.enabled" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveConfig">保存配置</el-button>
              <el-button @click="resetConfig">重置</el-button>
            </el-form-item>
          </el-form>
          
          <div class="route-debug" style="margin-top: 30px;">
            <el-card>
              <template #header>
                <span>路由调试信息</span>
              </template>
              <pre>{{ routeDebugInfo }}</pre>
            </el-card>
          </div>
        </div>
      </el-card>
    </base-layout>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import BaseLayout from '@/components/Layout/BaseLayout.vue';

const router = useRouter();
const route = useRoute();

const configForm = ref({
  systemId: route.params.id as string,
  moduleName: route.params.name as string,
  configName: '',
  configValue: '',
  enabled: true,
});

const routeDebugInfo = computed(() => {
  return {
    path: route.path,
    name: route.name,
    params: route.params,
    query: route.query,
    fullPath: route.fullPath,
  };
});

const goBack = () => {
  router.push(`/system/${route.params.id}/${route.params.name}`);
};

const saveConfig = () => {
  console.log('保存配置:', configForm.value);
};

const resetConfig = () => {
  configForm.value.configName = '';
  configForm.value.configValue = '';
  configForm.value.enabled = true;
};
</script>

<style scoped lang="less">
.module-config-page {
  padding: 20px;
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .config-content {
    .route-debug {
      pre {
        background: #f5f5f5;
        padding: 15px;
        border-radius: 4px;
        font-size: 12px;
        line-height: 1.5;
      }
    }
  }
}
</style>
