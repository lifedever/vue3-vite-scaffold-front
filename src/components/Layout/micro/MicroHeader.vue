<script setup lang="ts">
  import { Setting, SwitchButton, User } from '@element-plus/icons-vue';
  import { ElMessage } from 'element-plus';
  import { useAuth } from '@/utils/auth.ts';
  import { useRouter } from 'vue-router';

  interface Props {
    currentApp?: {
      id: string;
      title: string;
      url: string;
      path?: string;
      params?: Record<string, any>;
    } | null;
  }

  defineProps<Props>();

  const router = useRouter();
  const { currentUser, logout } = useAuth();

  // 处理用户菜单点击
  const handleUserMenuClick = (command: string) => {
    switch (command) {
      case 'profile':
        ElMessage.info('跳转到个人中心');
        break;
      case 'settings':
        ElMessage.info('跳转到系统设置');
        break;
      case 'logout':
        logout();
        ElMessage.success('已退出系统');
        router.push('/login');
        break;
    }
  };
</script>

<template>
  <div class="micro-header">
    <!-- 左侧：当前应用标题 -->
    <div class="header-left">
      <div class="app-title" v-if="currentApp">
        <span class="title-text">{{ currentApp.title }}</span>
        <el-tag size="small" type="info" class="app-tag">微应用</el-tag>
        <el-tag size="small" type="warning" class="app-path-tag">{{ currentApp.path || currentApp.id }}</el-tag>
      </div>
      <div v-else class="app-title">
        <span class="title-text">微前端应用</span>
      </div>
    </div>

    <!-- 中间：应用信息 -->
    <div class="header-center">
      <el-tag size="small" type="success">
        Wujie微前端
      </el-tag>
    </div>

    <!-- 右侧：用户操作区域 -->
    <div class="header-right">
      <el-dropdown @command="handleUserMenuClick" trigger="click">
        <div class="user-info">
          <el-avatar
            :src="
              currentUser?.avatar ||
              'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
            "
            :size="32"
            class="user-avatar"
          />
          <span class="user-name">{{ currentUser?.name || '用户' }}</span>
          <el-icon class="dropdown-icon">
            <component is="ArrowDown" />
          </el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">
              <el-icon><User /></el-icon>
              个人中心
            </el-dropdown-item>
            <el-dropdown-item command="settings">
              <el-icon><Setting /></el-icon>
              系统设置
            </el-dropdown-item>
            <el-dropdown-item divided command="logout">
              <el-icon><SwitchButton /></el-icon>
              退出系统
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<style scoped lang="less">
  .micro-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    padding: 0 24px;
    background: white;

    .header-left {
      .app-title {
        display: flex;
        align-items: center;
        gap: 12px;

        .title-text {
          font-size: 16px;
          font-weight: 500;
          color: #333;
        }

        .app-tag {
          font-size: 11px;
        }

        .app-path-tag {
          font-size: 11px;
          font-family: monospace;
        }
      }
    }

    .header-center {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .header-right {
      .user-info {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.3s;

        &:hover {
          background: #f5f5f5;
        }

        .user-avatar {
          border: 2px solid #e8e8e8;
        }

        .user-name {
          font-size: 14px;
          color: #333;
          font-weight: 500;
        }

        .dropdown-icon {
          font-size: 12px;
          color: #999;
          transition: transform 0.3s;
        }

        &:hover .dropdown-icon {
          transform: rotate(180deg);
        }
      }
    }
  }
</style>
