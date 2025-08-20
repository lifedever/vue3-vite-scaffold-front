<template>
  <div class="system-module-page">
    <base-layout>
      <template v-slot:mainHead>
        <div style="font-size: 16px">
          <span>系统模块 - {{ $route.params.id }}/{{ $route.params.name }}</span>
        </div>
      </template>
      
      <el-card>
        <template #header>
          <div class="card-header">
            <span>系统模块详情</span>
            <div>
              <el-button size="small" @click="goToSystem">返回系统</el-button>
              <el-button type="primary" size="small" @click="goBack">返回列表</el-button>
            </div>
          </div>
        </template>
        
        <div class="module-detail">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="系统ID">
              {{ $route.params.id }}
            </el-descriptions-item>
            <el-descriptions-item label="模块名称">
              {{ $route.params.name }}
            </el-descriptions-item>
            <el-descriptions-item label="完整路径">
              /system/{{ $route.params.id }}/{{ $route.params.name }}
            </el-descriptions-item>
            <el-descriptions-item label="模块状态">
              <el-tag type="success">正常</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="创建时间">
              2024-01-01 10:00:00
            </el-descriptions-item>
            <el-descriptions-item label="最后更新">
              2024-01-15 15:30:00
            </el-descriptions-item>
            <el-descriptions-item label="描述" :span="2">
              这是系统 {{ $route.params.id }} 下的 {{ $route.params.name }} 模块详情页面，
              展示了多层动态路由参数的使用方法。
            </el-descriptions-item>
          </el-descriptions>
          
          <div class="route-info" style="margin-top: 20px;">
            <el-alert
              title="路由信息"
              type="info"
              :closable="false"
              show-icon
            >
              <p><strong>路由路径：</strong>{{ $route.path }}</p>
              <p><strong>路由名称：</strong>{{ $route.name }}</p>
              <p><strong>路由参数：</strong>{{ JSON.stringify($route.params) }}</p>
            </el-alert>
          </div>
          
          <div class="actions" style="margin-top: 20px;">
            <el-button type="primary" @click="editModule">编辑模块</el-button>
            <el-button type="warning" @click="configModule">配置模块</el-button>
            <el-button type="danger" @click="deleteModule">删除模块</el-button>
          </div>
        </div>
      </el-card>
    </base-layout>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import BaseLayout from '@/components/Layout/BaseLayout.vue';

const router = useRouter();
const route = useRoute();

const goBack = () => {
  router.push('/system');
};

const goToSystem = () => {
  router.push(`/system/${route.params.id}`);
};

const editModule = () => {
  console.log('编辑模块:', route.params.id, route.params.name);
};

const configModule = () => {
  console.log('配置模块:', route.params.id, route.params.name);
};

const deleteModule = () => {
  console.log('删除模块:', route.params.id, route.params.name);
};
</script>

<style scoped lang="less">
.system-module-page {
  padding: 20px;
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .module-detail {
    .route-info {
      p {
        margin: 5px 0;
      }
    }
    
    .actions {
      text-align: center;
    }
  }
}
</style>
