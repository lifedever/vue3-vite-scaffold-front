<template>
  <div class="debug-routes-page">

      <el-card>
        <template #header>
          <span>自动生成的路由列表</span>
        </template>
        
        <div class="routes-info">
          <el-alert
            title="嵌套路由生成规则"
            type="info"
            :closable="false"
            show-icon
            style="margin-bottom: 20px;"
          >
            <ul>
              <li><strong>父路由：</strong>pages/system/Index.vue → /system (Route_System) 包含 &lt;router-view&gt;</li>
              <li><strong>子路由：</strong>pages/system/_id/Index.vue → /system/:id (Route_System_Id) 渲染在父路由中</li>
              <li><strong>嵌套子路由：</strong>pages/user/profile/Index.vue → /user/profile 渲染在 /user 的 &lt;router-view&gt; 中</li>
              <li><strong>微应用嵌套：</strong>pages/micro-app/user/Index.vue → /micro-app/user 渲染在微应用容器中</li>
            </ul>
          </el-alert>

          <el-tabs>
            <el-tab-pane label="嵌套路由树" name="tree">
              <div class="route-tree-container">
                <el-tree
                  :data="routeTree"
                  :props="{ children: 'children', label: 'label' }"
                  default-expand-all
                  node-key="id"
                  class="route-tree"
                >
                  <template #default="{ node, data }">
                    <div class="tree-node">
                      <div class="node-info">
                        <span class="node-label">{{ data.label }}</span>
                        <el-tag size="small" :type="data.type" style="margin-left: 8px;">
                          {{ data.path }}
                        </el-tag>
                        <el-tag size="small" type="info" style="margin-left: 5px;" v-if="data.hasRouterView">
                          &lt;router-view&gt;
                        </el-tag>
                      </div>
                      <div class="node-actions" v-if="!data.isDynamic">
                        <el-button size="small" @click="navigateToPath(data.path)">
                          访问
                        </el-button>
                      </div>
                    </div>
                  </template>
                </el-tree>
              </div>
            </el-tab-pane>

            <el-tab-pane label="扁平路由表" name="table">
              <el-table :data="routesList" style="width: 100%" border>
                <el-table-column prop="name" label="路由名称" width="300" />
                <el-table-column prop="path" label="路由路径" width="250" />
                <el-table-column prop="filePath" label="文件路径" />
                <el-table-column prop="level" label="嵌套层级" width="100">
                  <template #default="scope">
                    <el-tag :type="getLevelType(scope.row.level)">
                      {{ scope.row.level === 0 ? '根路由' : `第${scope.row.level}层` }}
                    </el-tag>
                  </template>
                </el-table-column>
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
            </el-tab-pane>
          </el-tabs>
          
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
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const routesList = ref<any[]>([]);
const routeTree = ref<any[]>([]);

onMounted(() => {
  // 获取所有路由信息
  const routes = router.getRoutes();

  // 生成扁平路由列表
  routesList.value = routes
    .filter(route => route.name?.toString().startsWith('Route_') || route.name?.toString().startsWith('MicroApp'))
    .map(route => ({
      name: route.name,
      path: route.path,
      filePath: getFilePathFromRoute(route),
      dynamicSegments: route.meta?.dynamicSegments || [],
      level: getRouteLevel(route.path),
    }))
    .sort((a, b) => a.path.localeCompare(b.path));

  // 生成嵌套路由树
  routeTree.value = buildRouteTree(routes);

  console.log('📋 路由列表:', routesList.value);
  console.log('🌳 路由树:', routeTree.value);
});

// 构建嵌套路由树
const buildRouteTree = (routes: any[]): any[] => {
  const tree: any[] = [];
  const routeMap = new Map();

  // 过滤并处理路由
  const filteredRoutes = routes.filter(route => {
    const name = route.name?.toString() || '';
    return name.startsWith('Route_') || name.startsWith('MicroApp') || name === 'Index';
  });

  // 递归处理路由及其子路由
  const processRoute = (route: any, parentPath = '', level = 0): any => {
    const name = route.name?.toString() || '';
    const isDynamic = route.path.includes(':');
    const hasChildren = route.children && route.children.length > 0;

    const treeNode = {
      id: route.name || route.path,
      label: name || '未命名路由',
      path: route.path,
      type: getRouteType(route),
      level,
      isDynamic,
      hasRouterView: hasChildren || hasRouterViewInComponent(route),
      children: []
    };

    // 处理子路由
    if (hasChildren) {
      treeNode.children = route.children.map((child: any) =>
        processRoute(child, route.path, level + 1)
      );
    }

    return treeNode;
  };

  // 处理根路由
  filteredRoutes.forEach(route => {
    if (!route.parent) {
      tree.push(processRoute(route));
    }
  });

  return tree;
};

// 获取路由类型
const getRouteType = (route: any): string => {
  const name = route.name?.toString() || '';
  if (name === 'Index') return 'success';
  if (name.startsWith('MicroApp')) return 'warning';
  if (route.path.includes(':')) return 'danger';
  return 'primary';
};

// 判断组件是否包含router-view（简化判断）
const hasRouterViewInComponent = (route: any): boolean => {
  const name = route.name?.toString() || '';
  // 根据路由名称判断是否为父路由（包含router-view）
  const parentRoutes = ['Route_System', 'Route_User', 'MicroApp', 'MicroApp_User'];
  return parentRoutes.includes(name);
};

// 获取路由层级
const getRouteLevel = (path: string): number => {
  return path.split('/').filter(Boolean).length - 1;
};

// 获取层级类型
const getLevelType = (level: number): string => {
  switch (level) {
    case 0: return 'success';
    case 1: return 'primary';
    case 2: return 'warning';
    default: return 'danger';
  }
};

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
  } else if (name.startsWith('MicroApp')) {
    const segments = name.replace('MicroApp_', '').split('_');
    const pathSegments = segments.map(s => s.toLowerCase());
    return `pages/micro-app/${pathSegments.join('/')}/Index.vue`;
  }
  return '未知';
};

const navigateToRoute = (routeInfo: any) => {
  router.push(routeInfo.path);
};

const navigateToPath = (path: string) => {
  router.push(path);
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

    .route-tree-container {
      background: #f9f9f9;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #e4e7ed;

      .route-tree {
        background: white;
        border-radius: 4px;

        :deep(.el-tree-node__content) {
          height: auto;
          padding: 8px 0;
        }

        .tree-node {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 4px 8px;
          border-radius: 4px;

          &:hover {
            background: #f5f7fa;
          }

          .node-info {
            display: flex;
            align-items: center;
            flex: 1;

            .node-label {
              font-weight: 500;
              color: #303133;
              margin-right: 8px;
            }
          }

          .node-actions {
            opacity: 0;
            transition: opacity 0.3s;
          }

          &:hover .node-actions {
            opacity: 1;
          }
        }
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
