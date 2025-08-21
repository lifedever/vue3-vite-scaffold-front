<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import { useMicroAppRouter } from '@/composables/useMicroAppRouter.ts';

  const router = useRouter();
  const { push: microPush, currentRoute: microCurrentRoute, isInMicroApp } = useMicroAppRouter();

  const navigateToUserProfile = () => {
    if (isInMicroApp) {
      microPush('/user/profile');
    } else {
      router.push('/user/profile');
    }
  };

  const navigateToUserSettings = () => {
    if (isInMicroApp) {
      microPush('/user/settings');
    } else {
      router.push('/user/settings');
    }
  };

  const navigateToUser = () => {
    if (isInMicroApp) {
      microPush('/user');
    } else {
      router.push('/user');
    }
  };

  const navigateToSystem = () => {
    if (isInMicroApp) {
      microPush('/system');
    } else {
      router.push('/system');
    }
  };
</script>

<template>
  <div class="nested-routes-demo">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>嵌套路由演示</span>
        </div>
      </template>

      <div class="demo-content">
        <el-alert
          title="嵌套路由功能说明"
          type="info"
          :closable="false"
          show-icon>
          <template #default>
            <p>本页面演示了新的嵌套路由功能：</p>
            <ul>
              <li>📁 <strong>文件夹嵌套表示父子路由</strong>：pages/user/profile/ 表示 /user/profile 是 /user 的子路由</li>
              <li>🎯 <strong>父组件包含 router-view</strong>：父路由组件中的 &lt;router-view&gt; 用于渲染子路由</li>
              <li>🚀 <strong>原生Vue Router</strong>：使用Vue Router原生的嵌套路由，不再需要自定义组件查找</li>
              <li>🔗 <strong>微应用支持</strong>：在微应用环境中也能正确使用嵌套路由</li>
            </ul>
          </template>
        </el-alert>

        <div class="navigation-section">
          <h3>路由导航测试</h3>
          <div class="button-group">
            <el-button type="primary" @click="navigateToUser">
              <i class="fa-solid fa-users"></i>
              用户管理 (/user)
            </el-button>
            <el-button type="success" @click="navigateToUserProfile">
              <i class="fa-solid fa-user"></i>
              用户资料 (/user/profile)
            </el-button>
            <el-button type="warning" @click="navigateToUserSettings">
              <i class="fa-solid fa-cog"></i>
              用户设置 (/user/settings)
            </el-button>
            <el-button type="info" @click="navigateToSystem">
              <i class="fa-solid fa-system"></i>
              系统管理 (/system)
            </el-button>
          </div>
        </div>

        <div class="status-section">
          <h3>当前状态</h3>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="环境类型">
              <el-tag :type="isInMicroApp ? 'success' : 'primary'">
                {{ isInMicroApp ? '微应用环境' : '主应用环境' }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="当前路由">
              {{ $route.path }}
            </el-descriptions-item>
            <el-descriptions-item label="微应用路由" v-if="isInMicroApp">
              {{ microCurrentRoute?.currentPath || '未设置' }}
            </el-descriptions-item>
            <el-descriptions-item label="路由参数" v-if="isInMicroApp">
              {{ JSON.stringify(microCurrentRoute?.params || {}) }}
            </el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="structure-section">
          <h3>路由结构说明</h3>
          <el-tree
            :data="routeStructure"
            :props="{ children: 'children', label: 'label' }"
            default-expand-all
            node-key="id">
            <template #default="{ node, data }">
              <span class="tree-node">
                <i :class="data.icon"></i>
                <span>{{ data.label }}</span>
                <el-tag size="small" type="info" v-if="data.path">{{ data.path }}</el-tag>
              </span>
            </template>
          </el-tree>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      routeStructure: [
        {
          id: 1,
          label: '用户管理模块',
          icon: 'fa-solid fa-folder',
          children: [
            {
              id: 11,
              label: '用户管理主页',
              icon: 'fa-solid fa-file',
              path: '/user'
            },
            {
              id: 12,
              label: '用户资料',
              icon: 'fa-solid fa-file',
              path: '/user/profile'
            },
            {
              id: 13,
              label: '用户设置',
              icon: 'fa-solid fa-file',
              path: '/user/settings'
            }
          ]
        },
        {
          id: 2,
          label: '系统管理模块',
          icon: 'fa-solid fa-folder',
          children: [
            {
              id: 21,
              label: '系统管理主页',
              icon: 'fa-solid fa-file',
              path: '/system'
            },
            {
              id: 22,
              label: '系统组件',
              icon: 'fa-solid fa-file',
              path: '/system/comp'
            }
          ]
        }
      ]
    }
  }
}
</script>

<style scoped lang="less">
.nested-routes-demo {
  padding: 20px;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: bold;
  }

  .demo-content {
    .navigation-section {
      margin: 30px 0;

      h3 {
        margin-bottom: 15px;
        color: #333;
      }

      .button-group {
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

    .status-section {
      margin: 30px 0;

      h3 {
        margin-bottom: 15px;
        color: #333;
      }
    }

    .structure-section {
      margin: 30px 0;

      h3 {
        margin-bottom: 15px;
        color: #333;
      }

      .tree-node {
        display: flex;
        align-items: center;
        gap: 8px;

        i {
          color: #409EFF;
        }

        .el-tag {
          margin-left: 10px;
        }
      }
    }
  }
}
</style>
