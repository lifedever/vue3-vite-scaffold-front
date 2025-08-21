<script setup lang="ts">
  import { reactive } from 'vue';
  import { useRouter } from 'vue-router';
  import BaseLayout from '@/components/Layout/BaseLayout.vue';

  const router = useRouter();

  const userProfile = reactive({
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    department: '技术部',
    position: '前端工程师',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  });

  const handleSave = () => {
    console.log('保存用户资料:', userProfile);
  };

  const goBack = () => {
    router.push('/user');
  };
</script>

<template>
  <base-layout>
    <template v-slot:mainHead>
      <div style="font-size: 16px">
        <span>用户资料</span>
      </div>
    </template>
    
    <div class="user-profile">
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item @click="goBack" style="cursor: pointer;">用户管理</el-breadcrumb-item>
          <el-breadcrumb-item>用户资料</el-breadcrumb-item>
        </el-breadcrumb>
      </div>

      <el-card>
        <div class="profile-header">
          <el-avatar :src="userProfile.avatar" :size="80" />
          <div class="profile-info">
            <h2>{{ userProfile.name }}</h2>
            <p>{{ userProfile.position }} - {{ userProfile.department }}</p>
          </div>
        </div>

        <el-divider />

        <el-form :model="userProfile" label-width="100px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="姓名">
                <el-input v-model="userProfile.name" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="邮箱">
                <el-input v-model="userProfile.email" />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="电话">
                <el-input v-model="userProfile.phone" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="部门">
                <el-input v-model="userProfile.department" />
              </el-form-item>
            </el-col>
          </el-row>

          <el-form-item label="职位">
            <el-input v-model="userProfile.position" />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleSave">保存</el-button>
            <el-button @click="goBack">返回</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <!-- 路由信息 -->
      <div class="info-section">
        <el-alert
          title="嵌套子路由示例"
          type="success"
          description="这是用户资料子页面，路径：src/pages/user/profile/Index.vue，对应路由：/user/profile，是 /user 的子路由，通过父组件的 router-view 渲染。"
          show-icon
          :closable="false">
        </el-alert>
      </div>
    </div>
  </base-layout>
</template>

<style scoped lang="less">
.user-profile {
  padding: 20px;

  .breadcrumb {
    margin-bottom: 20px;
  }

  .profile-header {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 20px;

    .profile-info {
      h2 {
        margin: 0 0 5px 0;
        color: #333;
      }

      p {
        margin: 0;
        color: #666;
      }
    }
  }

  .info-section {
    margin-top: 20px;
  }
}
</style>
