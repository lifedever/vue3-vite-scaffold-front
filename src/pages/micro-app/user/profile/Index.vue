<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { useRouter, useRoute } from 'vue-router';

  const router = useRouter();
  const route = useRoute();

  const userProfile = ref({
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    department: '技术部',
    position: '前端工程师',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  });

  onMounted(() => {
    console.log('🎯 微应用用户资料页面已加载，当前路径:', route.path);
  });

  const goBack = () => {
    router.push('/micro-app/user');
  };

  const handleSave = () => {
    console.log('保存用户资料:', userProfile.value);
  };
</script>

<template>
  <div class="micro-app-user-profile">
    <div class="page-header">
      <h2>👤 用户资料</h2>
      <p class="subtitle">这是用户管理的子路由页面</p>
    </div>

    <el-card class="info-card">
      <template #header>
        <div class="card-header">
          <span>路由信息</span>
        </div>
      </template>
      
      <el-descriptions :column="2" border>
        <el-descriptions-item label="当前路径">{{ route.path }}</el-descriptions-item>
        <el-descriptions-item label="路由名称">{{ route.name }}</el-descriptions-item>
        <el-descriptions-item label="父路由">/micro-app/user</el-descriptions-item>
        <el-descriptions-item label="渲染位置">父组件的 &lt;router-view&gt;</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card class="profile-card">
      <template #header>
        <div class="card-header">
          <span>个人信息</span>
        </div>
      </template>
      
      <div class="profile-header">
        <el-avatar :src="userProfile.avatar" :size="80" />
        <div class="profile-info">
          <h3>{{ userProfile.name }}</h3>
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

    <el-card class="feature-card">
      <template #header>
        <div class="card-header">
          <span>嵌套子路由说明</span>
        </div>
      </template>
      
      <el-alert
        title="子路由渲染机制"
        type="warning"
        :closable="false"
        show-icon>
        <template #default>
          <ul>
            <li>📁 <strong>文件位置</strong>：src/pages/micro-app/user/profile/Index.vue</li>
            <li>🔗 <strong>完整路径</strong>：/micro-app/user/profile</li>
            <li>🎯 <strong>渲染位置</strong>：在父组件 /micro-app/user 的 &lt;router-view&gt; 中</li>
            <li>🏗️ <strong>路由结构</strong>：/micro-app (根) → /user (子) → /profile (孙)</li>
            <li>✅ <strong>嵌套成功</strong>：实现了真正的三层嵌套路由</li>
          </ul>
        </template>
      </el-alert>
    </el-card>
  </div>
</template>

<style scoped lang="less">
.micro-app-user-profile {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;

  .page-header {
    text-align: center;
    margin-bottom: 20px;

    h2 {
      color: #E6A23C;
      margin-bottom: 5px;
    }

    .subtitle {
      color: #666;
      font-size: 14px;
    }
  }

  .info-card,
  .profile-card,
  .feature-card {
    margin-bottom: 20px;

    .card-header {
      font-size: 16px;
      font-weight: bold;
    }
  }

  .profile-header {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 20px;

    .profile-info {
      h3 {
        margin: 0 0 5px 0;
        color: #333;
      }

      p {
        margin: 0;
        color: #666;
      }
    }
  }
}
</style>
