<template>
  <div class="system-comp-page">
    <base-layout>
      <template v-slot:mainHead>
        <div style="font-size: 16px">
          <span>系统组件管理</span>
        </div>
      </template>

      <el-card>
        <template #header>
          <div class="card-header">
            <span>系统组件列表</span>
            <el-button type="primary" size="small">
              <i class="fa-solid fa-plus"></i>
              添加组件
            </el-button>
          </div>
        </template>

        <div class="comp-content">
          <el-alert
            title="路由测试成功"
            type="success"
            :closable="false"
            show-icon
            style="margin-bottom: 20px;"
          >
            <p>这个页面证明了嵌套路由生成成功！</p>
            <p><strong>文件路径：</strong>pages/system/comp/Index.vue</p>
            <p><strong>生成路由：</strong>/system/comp</p>
            <p><strong>路由名称：</strong>Route_System_Comp</p>
          </el-alert>

          <el-table :data="components" style="width: 100%">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="name" label="组件名称" width="200" />
            <el-table-column prop="type" label="组件类型" width="120" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.status === '正常' ? 'success' : 'warning'">
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="description" label="描述" />
            <el-table-column label="操作" width="150">
              <template #default="scope">
                <el-button size="small" @click="editComponent(scope.row)">编辑</el-button>
                <el-button size="small" type="danger" @click="deleteComponent(scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="navigation-links" style="margin-top: 20px;">
            <el-card>
              <template #header>
                <span>相关页面导航</span>
              </template>
              <div class="nav-buttons">
                <el-button @click="goToSystem">返回系统首页</el-button>
                <el-button @click="goToSystemDetail">查看系统详情</el-button>
                <el-button @click="goToDebugRoutes">查看路由调试</el-button>
              </div>
            </el-card>
          </div>
        </div>
      </el-card>
    </base-layout>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseLayout from '@/components/Layout/BaseLayout.vue';

const router = useRouter();

const components = ref([
  { id: 1, name: 'UserComponent', type: '用户组件', status: '正常', description: '用户管理相关组件' },
  { id: 2, name: 'SystemComponent', type: '系统组件', status: '正常', description: '系统核心组件' },
  { id: 3, name: 'DataComponent', type: '数据组件', status: '维护中', description: '数据处理组件' },
]);

const editComponent = (component: any) => {
  console.log('编辑组件:', component);
};

const deleteComponent = (component: any) => {
  console.log('删除组件:', component);
};

const goToSystem = () => {
  router.push('/system');
};

const goToSystemDetail = () => {
  router.push('/system/123');
};

const goToDebugRoutes = () => {
  router.push('/debug/routes');
};
</script>

<style scoped lang="less">
.system-comp-page {
  padding: 20px;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .comp-content {
    .navigation-links {
      .nav-buttons {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
    }
  }
}
</style>