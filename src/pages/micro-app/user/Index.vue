<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { useRouter, useRoute } from 'vue-router';

  const router = useRouter();
  const route = useRoute();

  const currentPath = ref('');

  onMounted(() => {
    currentPath.value = route.path;
    console.log('🎯 微应用用户管理页面已加载，当前路径:', currentPath.value);
  });

  const navigateToProfile = () => {
    router.push('/micro-app/user/profile');
  };

  const navigateToSettings = () => {
    router.push('/micro-app/user/settings');
  };

  const navigateToSystem = () => {
    router.push('/micro-app/system');
  };

  const users = ref([
    {
      id: 1,
      name: '张三',
      email: 'zhangsan@example.com',
      role: '管理员',
      status: '正常',
    },
    {
      id: 2,
      name: '李四',
      email: 'lisi@example.com',
      role: '用户',
      status: '正常',
    },
    {
      id: 3,
      name: '王五',
      email: 'wangwu@example.com',
      role: '用户',
      status: '禁用',
    },
  ]);
</script>

<template>
  <div class="micro-app-user">
    <div class="page-header">
      <h1>👥 用户管理</h1>
      <p class="subtitle">微应用中的用户管理模块</p>
    </div>

    <el-card class="info-card">
      <template #header>
        <div class="card-header">
          <span>当前状态信息</span>
        </div>
      </template>
      
      <el-descriptions :column="2" border>
        <el-descriptions-item label="当前路径">{{ route.path }}</el-descriptions-item>
        <el-descriptions-item label="路由名称">{{ route.name }}</el-descriptions-item>
        <el-descriptions-item label="父路由">/micro-app</el-descriptions-item>
        <el-descriptions-item label="加载方式">嵌套路由</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card class="navigation-card">
      <template #header>
        <div class="card-header">
          <span>子路由导航</span>
        </div>
      </template>
      
      <div class="nav-buttons">
        <el-button type="success" @click="navigateToProfile">
          <i class="fa-solid fa-user"></i>
          用户资料 (/micro-app/user/profile)
        </el-button>
        <el-button type="warning" @click="navigateToSettings">
          <i class="fa-solid fa-cog"></i>
          用户设置 (/micro-app/user/settings)
        </el-button>
        <el-button type="info" @click="navigateToSystem">
          <i class="fa-solid fa-system"></i>
          系统管理 (/micro-app/system)
        </el-button>
      </div>
    </el-card>

    <!-- 子路由占位符 -->
    <router-view />

    <el-card class="user-table-card">
      <template #header>
        <div class="card-header">
          <span>用户列表</span>
        </div>
      </template>
      
      <el-table :data="users" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column prop="role" label="角色" />
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="scope.row.status === '正常' ? 'success' : 'danger'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="navigateToProfile">
              查看资料
            </el-button>
            <el-button size="small" type="warning" @click="navigateToSettings">
              设置
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card class="feature-card">
      <template #header>
        <div class="card-header">
          <span>嵌套路由说明</span>
        </div>
      </template>
      
      <el-alert
        title="嵌套路由实现"
        type="success"
        :closable="false"
        show-icon>
        <template #default>
          <ul>
            <li>📁 <strong>文件结构</strong>：src/pages/micro-app/user/Index.vue</li>
            <li>🔗 <strong>路由路径</strong>：/micro-app/user (父路由: /micro-app)</li>
            <li>🎯 <strong>子路由占位</strong>：包含 &lt;router-view&gt; 用于渲染子路由</li>
            <li>🚀 <strong>导航方式</strong>：使用原生 Vue Router 进行路由跳转</li>
            <li>📦 <strong>微应用集成</strong>：完全集成在微应用框架中</li>
          </ul>
        </template>
      </el-alert>
    </el-card>
  </div>
</template>

<style scoped lang="less">
.micro-app-user {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;

  .page-header {
    text-align: center;
    margin-bottom: 30px;

    h1 {
      color: #67C23A;
      margin-bottom: 10px;
    }

    .subtitle {
      color: #666;
      font-size: 16px;
    }
  }

  .info-card,
  .navigation-card,
  .user-table-card,
  .feature-card {
    margin-bottom: 20px;

    .card-header {
      font-size: 16px;
      font-weight: bold;
    }
  }

  .nav-buttons {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;

    .el-button {
      i {
        margin-right: 8px;
      }
    }
  }
}
</style>
