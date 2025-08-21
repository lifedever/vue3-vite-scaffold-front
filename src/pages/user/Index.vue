<script setup lang="ts">
  import { useModal } from '@/components/Modal';
import { ref, reactive } from 'vue';
  import { useRouter } from 'vue-router';

  const router = useRouter();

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

  const searchForm = reactive({
    name: '',
    email: '',
    role: '',
  });

  const handleSearch = () => {
    console.log('搜索用户:', searchForm);
  };

  const handleEdit = (user: any) => {
    console.log('编辑用户:', user);
  };

  const handleDelete = (user: any) => {
    console.log('删除用户:', user);
  };

  const goToProfile = () => {
    router.push('/user/profile');
  };

  const goToSettings = () => {
    router.push('/user/settings');
  };

  const handleAddUser = () => {
    console.log('新增用户');
    useModal().open({
      component: () => import('./comp/addUser.vue'),
      modal: {
        title: '新增用户',
        width: 800,
      },
    })
  };
</script>

<template>
  <div class="user-management">
    <!-- 搜索表单 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="姓名">
          <el-input v-model="searchForm.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="searchForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select
            style="width: 150px"
            v-model="searchForm.role"
            placeholder="请选择角色"
          >
            <el-option label="管理员" value="admin" />
            <el-option label="用户" value="user" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button>重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 操作按钮 -->
    <div class="action-bar">
      <el-button type="primary" @click="handleAddUser">新增用户</el-button>
      <el-button @click="goToProfile">用户资料</el-button>
      <el-button @click="goToSettings">用户设置</el-button>
    </div>

    <!-- 用户表格 -->
    <el-card>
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
            <el-button size="small" @click="handleEdit(scope.row)">
              编辑
            </el-button>
            <el-button
              size="small"
              type="danger"
              @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 子路由占位符 -->
    <router-view />

    <!-- 路由信息 -->
    <div class="info-section">
      <el-alert
        title="嵌套路由示例"
        type="info"
        description="这是用户管理主页面，路径：src/pages/user/Index.vue，对应路由：/user。子路由会在上方的 router-view 中渲染。"
        show-icon
        :closable="false"
      ></el-alert>
    </div>
  </div>
</template>

<style scoped lang="less">
  .user-management {
    padding: 20px;

    .search-card {
      margin-bottom: 20px;
    }

    .action-bar {
      margin-bottom: 20px;
      display: flex;
      gap: 10px;
    }

    .info-section {
      margin-top: 20px;
    }
  }
</style>
