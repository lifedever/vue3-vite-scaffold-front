<template>
  <div class="micro-frontend-demo">
    <base-layout>
      <template v-slot:mainHead>
        <div style="font-size: 16px">
          <span>微前端框架演示</span>
        </div>
      </template>
      
      <div class="demo-content">
        <!-- 功能介绍 -->
        <el-card class="intro-card">
          <template #header>
            <h2>🏗️ 微前端框架</h2>
          </template>
          
          <div class="intro-content">
            <el-alert
              title="框架概述"
              type="info"
              :closable="false"
              show-icon
            >
              <p>基于原生 iframe 的微前端框架，支持相对路径组件加载和外部URL iframe加载，提供完整的微应用管理解决方案。</p>
            </el-alert>
            
            <div class="features">
              <h3>✨ 主要特性</h3>
              <ul>
                <li><strong>双模式加载</strong>：相对路径组件加载 + 外部URL iframe加载</li>
                <li><strong>状态缓存</strong>：浏览器刷新后自动恢复微应用状态</li>
                <li><strong>跨域支持</strong>：iframe天然支持跨域内容加载</li>
                <li><strong>错误处理</strong>：完善的加载状态和错误处理机制</li>
                <li><strong>菜单管理</strong>：支持本地和远程菜单配置</li>
              </ul>
            </div>
          </div>
        </el-card>

        <!-- 架构说明 -->
        <el-card class="architecture-card">
          <template #header>
            <h3>🏛️ 架构设计</h3>
          </template>
          
          <div class="architecture-content">
            <el-row :gutter="20">
              <el-col :span="12">
                <div class="arch-section">
                  <h4>相对路径微应用</h4>
                  <div class="arch-flow">
                    <div class="flow-item">菜单配置 (url: '/user')</div>
                    <div class="flow-arrow">↓</div>
                    <div class="flow-item">动态导入组件</div>
                    <div class="flow-arrow">↓</div>
                    <div class="flow-item">容器内渲染</div>
                    <div class="flow-arrow">↓</div>
                    <div class="flow-item">保持主框架</div>
                  </div>
                </div>
              </el-col>
              <el-col :span="12">
                <div class="arch-section">
                  <h4>外部URL微应用</h4>
                  <div class="arch-flow">
                    <div class="flow-item">菜单配置 (url: 'https://...')</div>
                    <div class="flow-arrow">↓</div>
                    <div class="flow-item">创建iframe</div>
                    <div class="flow-arrow">↓</div>
                    <div class="flow-item">加载外部网站</div>
                    <div class="flow-arrow">↓</div>
                    <div class="flow-item">跨域隔离</div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </el-card>

        <!-- 配置示例 -->
        <el-card class="config-card">
          <template #header>
            <h3>⚙️ 配置示例</h3>
          </template>
          
          <el-tabs v-model="activeTab">
            <el-tab-pane label="菜单配置" name="menu">
              <pre><code>{{ menuConfig }}</code></pre>
            </el-tab-pane>
            <el-tab-pane label="组件映射" name="component">
              <pre><code>{{ componentMapping }}</code></pre>
            </el-tab-pane>
            <el-tab-pane label="状态管理" name="state">
              <pre><code>{{ stateManagement }}</code></pre>
            </el-tab-pane>
          </el-tabs>
        </el-card>

        <!-- 实际演示 -->
        <el-card class="demo-card">
          <template #header>
            <h3>🎯 实际演示</h3>
          </template>
          
          <div class="demo-sections">
            <div class="demo-section">
              <h4>相对路径微应用演示</h4>
              <div class="demo-buttons">
                <el-button @click="openMicroApp('local-user')" type="primary">
                  用户管理 (相对路径)
                </el-button>
                <el-button @click="openMicroApp('local-settings')" type="success">
                  系统设置 (相对路径)
                </el-button>
              </div>
            </div>
            
            <div class="demo-section">
              <h4>外部URL微应用演示</h4>
              <div class="demo-buttons">
                <el-button @click="openMicroApp('dashboard')" type="warning">
                  百度首页 (iframe)
                </el-button>
                <el-button @click="openMicroApp('github')" type="info">
                  GitHub (iframe)
                </el-button>
              </div>
            </div>
            
            <div class="demo-section">
              <h4>本地页面演示</h4>
              <div class="demo-buttons">
                <el-button @click="goToRoute('/dashboard')" type="primary">
                  仪表盘 (本地路由)
                </el-button>
                <el-button @click="goToRoute('/user/profile')" type="success">
                  个人设置 (本地路由)
                </el-button>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 技术对比 -->
        <el-card class="comparison-card">
          <template #header>
            <h3>📊 技术对比</h3>
          </template>
          
          <el-table :data="comparisonData" style="width: 100%" border>
            <el-table-column prop="feature" label="特性" width="200" />
            <el-table-column prop="iframe" label="iframe方案" width="150" />
            <el-table-column prop="wujie" label="wujie方案" width="150" />
            <el-table-column prop="singleSpa" label="single-spa方案" width="150" />
            <el-table-column prop="description" label="说明" />
          </el-table>
        </el-card>
      </div>
    </base-layout>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseLayout from '@/components/Layout/BaseLayout.vue';

const router = useRouter();
const activeTab = ref('menu');

// 配置代码示例
const menuConfig = `// 微应用菜单配置
{
  id: 'local-user',
  title: '用户管理',
  icon: 'fa-solid fa-user',
  url: '/user', // 相对路径，容器内加载组件
  meta: {
    isMicroApp: true,
    description: '用户管理页面（相对路径，容器内加载组件）',
    iframeConfig: {},
    params: { theme: 'light', lang: 'zh-CN' },
  },
}

// 外部URL微应用
{
  id: 'dashboard',
  title: '百度',
  url: 'https://www.baidu.com', // 绝对路径，iframe加载
  meta: {
    isMicroApp: true,
    iframeConfig: {
      sandbox: 'allow-same-origin allow-scripts allow-forms',
      allowFullscreen: true,
    },
  },
}`;

const componentMapping = `// 相对路径组件映射
const getRelativePathComponent = (url: string) => {
  const routeMap: Record<string, any> = {
    '/dashboard': () => import('@/pages/dashboard/Index.vue'),
    '/user': () => import('@/pages/user/Index.vue'),
    '/settings': () => import('@/pages/settings/Index.vue'),
  };
  
  return routeMap[url] || null;
};

// 动态加载组件
const componentLoader = getRelativePathComponent(newApp.url);
if (componentLoader) {
  currentRelativeComponent.value = await componentLoader();
}`;

const stateManagement = `// 状态缓存管理
const cacheActiveApp = (appId: string) => {
  localStorage.setItem('micro-app-active', appId);
  sessionStorage.setItem('micro-app-active', appId);
};

const getCachedActiveApp = (): string | null => {
  return sessionStorage.getItem('micro-app-active') || 
         localStorage.getItem('micro-app-active');
};

// 恢复优先级：URL参数 > 缓存状态 > 默认菜单`;

// 技术对比数据
const comparisonData = ref([
  {
    feature: '跨域支持',
    iframe: '✅ 天然支持',
    wujie: '⚠️ 需要配置',
    singleSpa: '❌ 同域限制',
    description: 'iframe天然支持跨域，其他方案需要特殊处理'
  },
  {
    feature: '实现复杂度',
    iframe: '✅ 简单',
    wujie: '⚠️ 中等',
    singleSpa: '❌ 复杂',
    description: 'iframe实现最简单，无需复杂配置'
  },
  {
    feature: '性能开销',
    iframe: '⚠️ 中等',
    wujie: '✅ 较低',
    singleSpa: '✅ 最低',
    description: 'iframe有一定内存开销，但可接受'
  },
  {
    feature: '隔离性',
    iframe: '✅ 完全隔离',
    wujie: '✅ 良好',
    singleSpa: '⚠️ 一般',
    description: 'iframe提供最强的隔离性'
  },
  {
    feature: '通信能力',
    iframe: '⚠️ postMessage',
    wujie: '✅ 直接通信',
    singleSpa: '✅ 共享状态',
    description: 'iframe通信相对复杂，但足够使用'
  }
]);

const openMicroApp = (appId: string) => {
  router.push(`/micro-app/system?app=${appId}`);
};

const goToRoute = (path: string) => {
  router.push(path);
};
</script>

<style scoped lang="less">
.micro-frontend-demo {
  padding: 20px;
  
  .demo-content {
    display: flex;
    flex-direction: column;
    gap: 20px;
    
    .intro-card {
      .features {
        margin-top: 20px;
        
        h3 {
          margin: 0 0 10px 0;
          color: #333;
        }
        
        ul {
          margin: 0;
          padding-left: 20px;
          
          li {
            margin: 8px 0;
            line-height: 1.6;
          }
        }
      }
    }
    
    .architecture-card {
      .arch-section {
        h4 {
          margin: 0 0 15px 0;
          color: #333;
          text-align: center;
        }
        
        .arch-flow {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          
          .flow-item {
            padding: 10px 15px;
            background: #f0f9ff;
            border: 1px solid #e0f2fe;
            border-radius: 6px;
            text-align: center;
            font-size: 13px;
            width: 100%;
          }
          
          .flow-arrow {
            color: #409EFF;
            font-size: 18px;
            font-weight: bold;
          }
        }
      }
    }
    
    .config-card {
      pre {
        background: #f5f5f5;
        padding: 15px;
        border-radius: 6px;
        overflow-x: auto;
        
        code {
          font-family: 'Courier New', monospace;
          font-size: 13px;
          line-height: 1.5;
        }
      }
    }
    
    .demo-card {
      .demo-sections {
        .demo-section {
          margin-bottom: 25px;
          
          h4 {
            margin: 0 0 15px 0;
            color: #333;
            font-size: 16px;
          }
          
          .demo-buttons {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
          }
        }
      }
    }
  }
}
</style>
