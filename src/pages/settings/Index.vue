<template>
  <div class="settings-page">
    <div class="page-header">
      <h1>系统设置</h1>
      <p class="page-description">这是一个相对路径微应用示例 - 系统设置页面</p>
    </div>

    <div class="page-content">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-card class="settings-menu">
            <template #header>
              <span>设置分类</span>
            </template>
            <el-menu :default-active="activeMenu" @select="handleMenuSelect">
              <el-menu-item index="basic">
                <i class="fa-solid fa-cog"></i>
                <span>基础设置</span>
              </el-menu-item>
              <el-menu-item index="security">
                <i class="fa-solid fa-shield-alt"></i>
                <span>安全设置</span>
              </el-menu-item>
              <el-menu-item index="notification">
                <i class="fa-solid fa-bell"></i>
                <span>通知设置</span>
              </el-menu-item>
              <el-menu-item index="appearance">
                <i class="fa-solid fa-palette"></i>
                <span>外观设置</span>
              </el-menu-item>
            </el-menu>
          </el-card>
        </el-col>

        <el-col :span="16">
          <el-card class="settings-content">
            <template #header>
              <span>{{ getMenuTitle(activeMenu) }}</span>
            </template>

            <!-- 基础设置 -->
            <div v-if="activeMenu === 'basic'" class="setting-section">
              <el-form :model="basicSettings" label-width="120px">
                <el-form-item label="系统名称">
                  <el-input v-model="basicSettings.systemName" />
                </el-form-item>
                <el-form-item label="系统描述">
                  <el-input v-model="basicSettings.systemDesc" type="textarea" :rows="3" />
                </el-form-item>
                <el-form-item label="默认语言">
                  <el-select v-model="basicSettings.language">
                    <el-option label="中文" value="zh-CN" />
                    <el-option label="English" value="en-US" />
                  </el-select>
                </el-form-item>
                <el-form-item label="时区">
                  <el-select v-model="basicSettings.timezone">
                    <el-option label="北京时间 (UTC+8)" value="Asia/Shanghai" />
                    <el-option label="纽约时间 (UTC-5)" value="America/New_York" />
                  </el-select>
                </el-form-item>
              </el-form>
            </div>

            <!-- 安全设置 -->
            <div v-if="activeMenu === 'security'" class="setting-section">
              <el-form :model="securitySettings" label-width="120px">
                <el-form-item label="密码策略">
                  <el-checkbox-group v-model="securitySettings.passwordPolicy">
                    <el-checkbox label="requireUppercase">要求大写字母</el-checkbox>
                    <el-checkbox label="requireNumbers">要求数字</el-checkbox>
                    <el-checkbox label="requireSymbols">要求特殊字符</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
                <el-form-item label="最小密码长度">
                  <el-input-number v-model="securitySettings.minPasswordLength" :min="6" :max="20" />
                </el-form-item>
                <el-form-item label="登录失败锁定">
                  <el-switch v-model="securitySettings.lockoutEnabled" />
                </el-form-item>
                <el-form-item label="会话超时(分钟)">
                  <el-input-number v-model="securitySettings.sessionTimeout" :min="5" :max="480" />
                </el-form-item>
              </el-form>
            </div>

            <!-- 通知设置 -->
            <div v-if="activeMenu === 'notification'" class="setting-section">
              <el-form :model="notificationSettings" label-width="120px">
                <el-form-item label="邮件通知">
                  <el-switch v-model="notificationSettings.emailEnabled" />
                </el-form-item>
                <el-form-item label="短信通知">
                  <el-switch v-model="notificationSettings.smsEnabled" />
                </el-form-item>
                <el-form-item label="浏览器通知">
                  <el-switch v-model="notificationSettings.browserEnabled" />
                </el-form-item>
                <el-form-item label="通知频率">
                  <el-radio-group v-model="notificationSettings.frequency">
                    <el-radio label="immediate">立即</el-radio>
                    <el-radio label="hourly">每小时</el-radio>
                    <el-radio label="daily">每日</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-form>
            </div>

            <!-- 外观设置 -->
            <div v-if="activeMenu === 'appearance'" class="setting-section">
              <el-form :model="appearanceSettings" label-width="120px">
                <el-form-item label="主题">
                  <el-radio-group v-model="appearanceSettings.theme">
                    <el-radio label="light">浅色主题</el-radio>
                    <el-radio label="dark">深色主题</el-radio>
                    <el-radio label="auto">跟随系统</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="主色调">
                  <el-color-picker v-model="appearanceSettings.primaryColor" />
                </el-form-item>
                <el-form-item label="字体大小">
                  <el-slider v-model="appearanceSettings.fontSize" :min="12" :max="18" show-stops />
                </el-form-item>
                <el-form-item label="紧凑模式">
                  <el-switch v-model="appearanceSettings.compactMode" />
                </el-form-item>
              </el-form>
            </div>

            <div class="setting-actions">
              <el-button type="primary" @click="saveSettings">保存设置</el-button>
              <el-button @click="resetSettings">重置</el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// 当前激活的菜单
const activeMenu = ref('basic');

// 各种设置数据
const basicSettings = ref({
  systemName: 'Vue3微前端系统',
  systemDesc: '基于Vue3和Vite构建的微前端应用系统',
  language: 'zh-CN',
  timezone: 'Asia/Shanghai'
});

const securitySettings = ref({
  passwordPolicy: ['requireUppercase', 'requireNumbers'],
  minPasswordLength: 8,
  lockoutEnabled: true,
  sessionTimeout: 30
});

const notificationSettings = ref({
  emailEnabled: true,
  smsEnabled: false,
  browserEnabled: true,
  frequency: 'immediate'
});

const appearanceSettings = ref({
  theme: 'light',
  primaryColor: '#409EFF',
  fontSize: 14,
  compactMode: false
});

// 方法
const handleMenuSelect = (key: string) => {
  activeMenu.value = key;
};

const getMenuTitle = (key: string) => {
  const titles: Record<string, string> = {
    basic: '基础设置',
    security: '安全设置',
    notification: '通知设置',
    appearance: '外观设置'
  };
  return titles[key] || '设置';
};

const saveSettings = () => {
  console.log('保存设置');
  // 这里可以调用API保存设置
};

const resetSettings = () => {
  console.log('重置设置');
  // 这里可以重置设置到默认值
};
</script>

<style scoped lang="less">
.settings-page {
  padding: 20px;
  height: 100%;
  overflow: auto;
  background: #f5f5f5;

  .page-header {
    margin-bottom: 20px;
    
    h1 {
      margin: 0 0 8px 0;
      color: #333;
      font-size: 24px;
    }

    .page-description {
      margin: 0;
      color: #666;
      font-size: 14px;
    }
  }

  .page-content {
    .settings-menu {
      height: fit-content;

      :deep(.el-menu) {
        border: none;

        .el-menu-item {
          i {
            margin-right: 8px;
          }
        }
      }
    }

    .settings-content {
      min-height: 500px;

      .setting-section {
        margin-bottom: 20px;
      }

      .setting-actions {
        padding-top: 20px;
        border-top: 1px solid #eee;
        text-align: right;
      }
    }
  }
}
</style>
