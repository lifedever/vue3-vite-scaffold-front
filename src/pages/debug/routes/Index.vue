<template>
  <div class="debug-routes-page">
    <base-layout>
      <template v-slot:mainHead>
        <div style="font-size: 16px">
          <span>路由调试信息</span>
        </div>
      </template>
      
      <el-card>
        <template #header>
          <span>自动生成的路由列表</span>
        </template>
        
        <div class="routes-info">
          <el-alert
            title="路由生成规则"
            type="info"
            :closable="false"
            show-icon
            style="margin-bottom: 20px;"
          >
            <ul>
              <li><strong>普通路由：</strong>pages/system/Index.vue → /system (Route_System)</li>
              <li><strong>嵌套路由：</strong>pages/system/comp/Index.vue → /system/comp (Route_System_Comp)</li>
              <li><strong>动态参数：</strong>pages/system/_id/Index.vue → /system/:id (Route_System_Id)</li>
              <li><strong>多层动态：</strong>pages/system/_id/_name/Index.vue → /system/:id/:name (Route_System_Id_Name)</li>
              <li><strong>混合路由：</strong>pages/system/_id/_name/config/Index.vue → /system/:id/:name/config (Route_System_Id_Name_Config)</li>
            </ul>
          </el-alert>
          
          <el-table :data="routesList" style="width: 100%" border>
            <el-table-column prop="name" label="路由名称" width="300" />
            <el-table-column prop="path" label="路由路径" width="250" />
            <el-table-column prop="filePath" label="文件路径" />
            <el-table-column prop="dynamicSegments" label="动态参数" width="150">
              <template #default="scope">
                <el-tag
                  v-for="param in scope.row.dynamicSegments"
                  :key="param"
                  size="small"
                  style="margin-right: 5px;"
                >
                  {{ param }}
                </el-tag>
                <span v-if="!scope.row.dynamicSegments?.length">-</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100">
              <template #default="scope">
                <el-button
                  size="small"
                  @click="navigateToRoute(scope.row)"
                  :disabled="scope.row.dynamicSegments?.length > 0"
                >
                  访问
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          
          <div class="test-links" style="margin-top: 30px;">
            <el-card>
              <template #header>
                <span>路由测试链接</span>
              </template>
              <div class="test-sections">
                <div class="test-section">
                  <h4>普通路由测试</h4>
                  <div class="test-link-grid">
                    <el-button @click="testRoute('/system')" type="primary">
                      /system (系统首页)
                    </el-button>
                    <el-button @click="testRoute('/system/comp')" type="success">
                      /system/comp (系统组件)
                    </el-button>
                    <el-button @click="testRoute('/user')" type="info">
                      /user (用户管理)
                    </el-button>
                  </div>
                </div>

                <div class="test-section">
                  <h4>动态路由测试</h4>
                  <div class="test-link-grid">
                    <el-button @click="testRoute('/system/123')" type="primary">
                      /system/123 (单参数)
                    </el-button>
                    <el-button @click="testRoute('/system/456/user-module')" type="success">
                      /system/456/user-module (双参数)
                    </el-button>
                    <el-button @click="testRoute('/system/789/admin-module/config')" type="warning">
                      /system/789/admin-module/config (混合路由)
                    </el-button>
                  </div>
                </div>

                <div class="test-section">
                  <h4>其他测试路由</h4>
                  <div class="test-link-grid">
                    <el-button @click="testRoute('/dashboard/100')" type="info">
                      /dashboard/100 (仪表盘详情)
                    </el-button>
                    <el-button @click="testRoute('/user/profile')" type="warning">
                      /user/profile (用户资料)
                    </el-button>
                    <el-button @click="testRoute('/user/settings')" type="danger">
                      /user/settings (用户设置)
                    </el-button>
                  </div>
                </div>
              </div>
            </el-card>
          </div>
        </div>
      </el-card>
    </base-layout>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import BaseLayout from '@/components/Layout/BaseLayout.vue';

const router = useRouter();

const routesList = ref<any[]>([]);

onMounted(() => {
  // 获取所有路由信息
  const routes = router.getRoutes();
  
  routesList.value = routes
    .filter(route => route.name?.toString().startsWith('Route_'))
    .map(route => ({
      name: route.name,
      path: route.path,
      filePath: getFilePathFromRoute(route),
      dynamicSegments: route.meta?.dynamicSegments || [],
    }))
    .sort((a, b) => a.path.localeCompare(b.path));
});

const getFilePathFromRoute = (route: any): string => {
  // 尝试从路由名称推断文件路径
  const name = route.name?.toString() || '';
  if (name.startsWith('Route_')) {
    const segments = name.replace('Route_', '').split('_');
    const pathSegments = segments.map(segment => {
      // 如果是动态参数，添加下划线前缀
      if (route.meta?.dynamicSegments?.includes(segment.toLowerCase())) {
        return `_${segment.toLowerCase()}`;
      }
      return segment.toLowerCase();
    });
    return `pages/${pathSegments.join('/')}/Index.vue`;
  }
  return '未知';
};

const navigateToRoute = (routeInfo: any) => {
  router.push(routeInfo.path);
};

const testRoute = (path: string) => {
  router.push(path);
};
</script>

<style scoped lang="less">
.debug-routes-page {
  padding: 20px;
  
  .routes-info {
    ul {
      margin: 0;
      padding-left: 20px;
      
      li {
        margin: 5px 0;
      }
    }
    
    .test-sections {
      .test-section {
        margin-bottom: 20px;

        h4 {
          margin: 0 0 10px 0;
          color: #333;
          font-size: 16px;
        }

        .test-link-grid {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
      }
    }
  }
}
</style>
