<template>
  <div class="system-detail-page">
    <base-layout>
      <template v-slot:mainHead>
        <div style="font-size: 16px">
          <span>系统详情 - ID: {{ $route.params.id }}</span>
        </div>
      </template>
      
      <el-card>
        <template #header>
          <div class="card-header">
            <span>系统详情</span>
            <el-button type="primary" size="small" @click="goBack">返回列表</el-button>
          </div>
        </template>
        
        <div class="system-detail">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="系统ID">
              {{ $route.params.id }}
            </el-descriptions-item>
            <el-descriptions-item label="系统名称">
              系统 {{ $route.params.id }}
            </el-descriptions-item>
            <el-descriptions-item label="创建时间">
              2024-01-01 10:00:00
            </el-descriptions-item>
            <el-descriptions-item label="状态">
              <el-tag type="success">运行中</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="描述" :span="2">
              这是系统 {{ $route.params.id }} 的详细信息页面，展示动态路由参数的使用。
            </el-descriptions-item>
          </el-descriptions>
          
          <div class="actions" style="margin-top: 20px;">
            <el-button type="primary" @click="editSystem">编辑系统</el-button>
            <el-button type="danger" @click="deleteSystem">删除系统</el-button>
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

const editSystem = () => {
  console.log('编辑系统:', route.params.id);
};

const deleteSystem = () => {
  console.log('删除系统:', route.params.id);
};
</script>

<style scoped lang="less">
.system-detail-page {
  padding: 20px;
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .system-detail {
    .actions {
      text-align: center;
    }
  }
}
</style>
