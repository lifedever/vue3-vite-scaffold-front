<script setup lang="ts">
  import { reactive } from 'vue';
  import { useRouter } from 'vue-router';
  import BaseLayout from '@/components/Layout/BaseLayout.vue';

  const router = useRouter();

  const settings = reactive({
    notifications: {
      email: true,
      sms: false,
      push: true
    },
    privacy: {
      profileVisible: true,
      showEmail: false,
      showPhone: false
    },
    security: {
      twoFactor: false,
      loginNotification: true
    }
  });

  const handleSave = () => {
    console.log('保存用户设置:', settings);
  };

  const goBack = () => {
    router.push('/user');
  };
</script>

<template>
  <base-layout>
    <template v-slot:mainHead>
      <div style="font-size: 16px">
        <span>用户设置</span>
      </div>
    </template>
    
    <div class="user-settings">
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item @click="goBack" style="cursor: pointer;">用户管理</el-breadcrumb-item>
          <el-breadcrumb-item>用户设置</el-breadcrumb-item>
        </el-breadcrumb>
      </div>

      <el-row :gutter="20">
        <el-col :span="8">
          <el-card title="通知设置">
            <div class="setting-item">
              <div class="setting-label">邮件通知</div>
              <el-switch v-model="settings.notifications.email" />
            </div>
            <div class="setting-item">
              <div class="setting-label">短信通知</div>
              <el-switch v-model="settings.notifications.sms" />
            </div>
            <div class="setting-item">
              <div class="setting-label">推送通知</div>
              <el-switch v-model="settings.notifications.push" />
            </div>
          </el-card>
        </el-col>

        <el-col :span="8">
          <el-card title="隐私设置">
            <div class="setting-item">
              <div class="setting-label">公开个人资料</div>
              <el-switch v-model="settings.privacy.profileVisible" />
            </div>
            <div class="setting-item">
              <div class="setting-label">显示邮箱</div>
              <el-switch v-model="settings.privacy.showEmail" />
            </div>
            <div class="setting-item">
              <div class="setting-label">显示电话</div>
              <el-switch v-model="settings.privacy.showPhone" />
            </div>
          </el-card>
        </el-col>

        <el-col :span="8">
          <el-card title="安全设置">
            <div class="setting-item">
              <div class="setting-label">双因子认证</div>
              <el-switch v-model="settings.security.twoFactor" />
            </div>
            <div class="setting-item">
              <div class="setting-label">登录通知</div>
              <el-switch v-model="settings.security.loginNotification" />
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="action-bar">
        <el-button type="primary" @click="handleSave">保存设置</el-button>
        <el-button @click="goBack">返回</el-button>
      </div>

      <!-- 路由信息 -->
      <div class="info-section">
        <el-alert
          title="嵌套子路由示例"
          type="warning"
          description="这是用户设置子页面，路径：src/pages/user/settings/Index.vue，对应路由：/user/settings，是 /user 的子路由，通过父组件的 router-view 渲染。"
          show-icon
          :closable="false">
        </el-alert>
      </div>
    </div>
  </base-layout>
</template>

<style scoped lang="less">
.user-settings {
  padding: 20px;

  .breadcrumb {
    margin-bottom: 20px;
  }

  .setting-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    .setting-label {
      font-size: 14px;
      color: #333;
    }
  }

  .action-bar {
    margin-top: 30px;
    text-align: center;
    
    .el-button {
      margin: 0 10px;
    }
  }

  .info-section {
    margin-top: 20px;
  }
}
</style>
