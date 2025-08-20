<script setup lang="ts">
  import { ArrowDown, UserFilled } from '@element-plus/icons-vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { useUserStore } from '@/store/modules/user';
  import { computed, ref, onMounted } from 'vue';
  import { useConfirm } from '@/components/Confirm/index';
  // import { appApi } from '@/api'; // 已移除业务相关API
  import { useRouter } from 'vue-router';
  import { useModal } from '@/components/Modal/index';

  const userStore = useUserStore();
  const userGet = computed(() => userStore.userGet);
  const isAdminGet = computed(() => userStore.isAdminGet);
  const router = useRouter();

  // 版本信息
  const buildVersion = ref('');

  // 加载版本信息
  const loadVersionInfo = async () => {
    try {
      const response = await import('@/assets/generated/version.json');
      buildVersion.value = response.default?.buildVersion || '';
    } catch (error) {
      console.warn('无法加载版本信息:', error);
      buildVersion.value = '';
    }
  };

  const handleLogout = () => {
    useConfirm()
      .confirm('确认退出系统吗？')
      .then(() => {
        appApi.logout().then(() => {
          location.href = '/login';
        });
      });
  };

  const handlerChangePassword = () => {
    useModal().open({
      component: () => import('./ChangePasswordModal.vue'),
      modal: {
        title: '修改密码',
        width: 400,
      },
    });
  };

  const handleGonggao = () => {
    useModal().open({
      component: () => import('./GonggaoModal.vue'),
      modal: {
        width: 800,
      },
    });
  };

  onMounted(() => {
    loadVersionInfo();
  });
</script>

<template>
  <div class="action">
    <el-dropdown trigger="click" placement="bottom-end" v-if="userGet">
      <el-link :underline="'never'">
        <div class="user-info">
          <el-avatar :size="32" :icon="UserFilled"></el-avatar>
          <div class="user-details">
            <span class="user-name">
              {{ userGet.systemUser?.nickName || userGet.loginName }}
            </span>
            <span class="build-version" v-if="buildVersion">
              v{{ buildVersion }}
            </span>
          </div>
          <el-icon :size="12" class="dropdown-arrow">
            <arrow-down />
          </el-icon>
        </div>
      </el-link>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="handlerChangePassword">
            修改密码
          </el-dropdown-item>
          <el-dropdown-item @click="handleLogout" divided>
            退出系统
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<style scoped lang="less">
  .action {
    width: 500px;
    display: flex;
    flex-direction: row;
    justify-content: right;
    align-items: center;
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm, 8px);
    padding: var(--spacing-xs, 4px) var(--spacing-sm, 8px);
    border-radius: var(--border-radius-base, 4px);
    transition: background-color 0.2s ease;

    &:hover {
      background-color: rgba(0, 0, 0, 0.05);
    }
  }

  .user-details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    margin-right: var(--spacing-xs, 4px);
  }

  .user-name {
    font-size: 15px;
    font-weight: 500;
    color: var(--el-text-color-primary);
    line-height: 1.2;
    white-space: nowrap;
  }

  .build-version {
    font-size: 11px;
    color: var(--el-text-color-secondary);
    font-weight: 400;
    line-height: 1;
    opacity: 0.8;
    font-family: 'Monaco', 'Menlo', monospace;
    background: rgba(0, 0, 0, 0.05);
    padding: 1px 4px;
    border-radius: 2px;
    white-space: nowrap;
  }

  .dropdown-arrow {
    flex-shrink: 0;
    transition: transform 0.2s ease;
  }

  .user-info:hover .dropdown-arrow {
    transform: translateY(1px);
  }

  /* 响应式适配 */
  @media (max-width: 768px) {
    .action {
      width: auto;
      min-width: 200px;
    }

    .user-name {
      font-size: 14px;
    }

    .build-version {
      font-size: 10px;
    }
  }
</style>
