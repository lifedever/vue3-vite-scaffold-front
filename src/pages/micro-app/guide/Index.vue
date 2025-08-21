<template>
  <div class="micro-app-guide">
    <div class="guide-container">
      <!-- 页面标题 -->
      <div class="guide-header">
        <h1>🏗️ 微应用脚手架使用指南</h1>
        <p class="guide-subtitle">
          完整的微应用开发、配置和集成说明文档
        </p>
      </div>

      <!-- 快速导航 -->
      <el-card class="navigation-card">
        <template #header>
          <h2>📋 快速导航</h2>
        </template>
        <div class="navigation-grid">
          <div class="nav-item" @click="scrollToSection('page-integration')">
            <i class="fa-solid fa-puzzle-piece"></i>
            <span>页面集成</span>
          </div>
          <div class="nav-item" @click="scrollToSection('menu-config')">
            <i class="fa-solid fa-list"></i>
            <span>菜单配置</span>
          </div>
          <div class="nav-item" @click="scrollToSection('dynamic-routes')">
            <i class="fa-solid fa-route"></i>
            <span>动态路由</span>
          </div>
          <div class="nav-item" @click="scrollToSection('examples')">
            <i class="fa-solid fa-code"></i>
            <span>示例代码</span>
          </div>
        </div>
      </el-card>

      <!-- 1. 微应用页面集成 -->
      <el-card id="page-integration" class="section-card">
        <template #header>
          <h2>🧩 1. 微应用页面集成</h2>
        </template>

        <div class="section-content">
          <el-alert
            title="集成概述"
            type="info"
            :closable="false"
            show-icon
            style="margin-bottom: 20px"
          >
            本脚手架支持两种微应用集成方式：相对路径组件加载和外部URL iframe加载。
          </el-alert>

          <el-tabs v-model="integrationTab">
            <el-tab-pane label="相对路径集成" name="relative">
              <div class="tab-content">
                <h3>📁 相对路径微应用集成</h3>
                <p>
                  适用于在同一项目内的页面组件，通过Vue Router动态加载组件。
                </p>

                <h4>📂 目录结构</h4>
                <pre><code>src/pages/micro-app/
├── user/                    # 用户管理微应用
│   ├── Index.vue           # 主页面
│   └── profile/            # 子页面
│       └── Index.vue
├── settings/               # 设置微应用
│   └── Index.vue
└── example/                # 示例微应用
    └── Index.vue</code></pre>

                <h4>🛠️ 创建步骤</h4>
                <ol>
                  <li>
                    在 <code>src/pages/micro-app/</code> 目录下创建新的文件夹
                  </li>
                  <li>创建 <code>Index.vue</code> 文件作为微应用入口</li>
                  <li>在菜单配置中添加对应的菜单项</li>
                  <li>配置 <code>url</code> 为相对路径（如：<code>/user</code>）</li>
                </ol>

                <h4>💡 示例代码</h4>
                <pre><code>// src/pages/micro-app/user/Index.vue
&lt;template&gt;
  &lt;div class="user-management"&gt;
    &lt;h1&gt;用户管理&lt;/h1&gt;
    &lt;!-- 你的页面内容 --&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
  // 页面逻辑
&lt;/script&gt;</code></pre>
              </div>
            </el-tab-pane>

            <el-tab-pane label="iframe集成" name="iframe">
              <div class="tab-content">
                <h3>🌐 外部URL iframe集成</h3>
                <p>适用于集成外部网站或独立部署的应用，通过iframe加载。</p>

                <h4>🔧 配置要求</h4>
                <ul>
                  <li>目标网站需要允许被iframe嵌入</li>
                  <li>
                    配置合适的 <code>sandbox</code> 属性确保安全性
                  </li>
                  <li>处理可能的跨域通信需求</li>
                </ul>

                <h4>⚙️ 配置示例</h4>
                <pre><code>// 外部URL微应用配置
{
  id: 'external-app',
  title: '外部应用',
  icon: 'fa-solid fa-external-link',
  url: 'https://example.com', // 完整URL
  meta: {
    isMicroApp: true,
    iframeConfig: {
      sandbox: 'allow-same-origin allow-scripts allow-forms',
      allowFullscreen: true,
    },
  },
}</code></pre>

                <h4>🔒 安全配置</h4>
                <p>iframe的sandbox属性可以控制嵌入内容的权限：</p>
                <ul>
                  <li>
                    <code>allow-same-origin</code>: 允许同源访问
                  </li>
                  <li>
                    <code>allow-scripts</code>: 允许执行脚本
                  </li>
                  <li>
                    <code>allow-forms</code>: 允许表单提交
                  </li>
                  <li>
                    <code>allow-popups</code>: 允许弹窗
                  </li>
                </ul>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-card>

      <!-- 2. 微应用菜单配置 -->
      <el-card id="menu-config" class="section-card">
        <template #header>
          <h2>📋 2. 微应用菜单配置及选项</h2>
        </template>

        <div class="section-content">
          <el-alert
            title="配置文件位置"
            type="success"
            :closable="false"
            show-icon
            style="margin-bottom: 20px"
          >
            菜单配置文件位于：<code>src/config/micro/menu/menuData.ts</code>
          </el-alert>

          <el-tabs v-model="menuTab">
            <el-tab-pane label="配置结构" name="structure">
              <div class="tab-content">
                <h3>📊 配置数据结构</h3>
                <pre><code>interface MenuItem {
  /** 菜单唯一标识 */
  id: string;
  /** 菜单显示标题 */
  title: string;
  /** FontAwesome图标类名 */
  icon?: string;
  /** 本地路由路径（用于本地页面） */
  path?: string;
  /** 微应用URL地址（用于微应用） */
  url?: string;
  /** 子菜单列表 */
  children?: MenuItem[];
  /** 菜单元数据配置 */
  meta?: {
    /** 是否为微应用 */
    isMicroApp?: boolean;
    /** iframe配置 */
    iframeConfig?: IframeConfig;
    /** 传递给子应用的参数 */
    params?: Record&lt;string, any&gt;;
    /** 是否需要认证 */
    requireAuth?: boolean;
    /** 是否隐藏菜单 */
    hidden?: boolean;
    /** 菜单描述信息 */
    description?: string;
  };
}</code></pre>
              </div>
            </el-tab-pane>

            <el-tab-pane label="配置选项" name="options">
              <div class="tab-content">
                <h3>⚙️ 详细配置选项说明</h3>
                
                <el-table :data="configOptions" border style="width: 100%; margin-top: 20px;">
                  <el-table-column prop="property" label="属性" width="150" />
                  <el-table-column prop="type" label="类型" width="120" />
                  <el-table-column prop="required" label="必需" width="80">
                    <template #default="scope">
                      <el-tag :type="scope.row.required ? 'danger' : 'info'" size="small">
                        {{ scope.row.required ? '是' : '否' }}
                      </el-tag>
                    </template>
                  </el-table-column>
                  <el-table-column prop="description" label="说明" />
                </el-table>

                <h3 style="margin-top: 30px;">🎯 Meta配置详解</h3>
                <el-table :data="metaOptions" border style="width: 100%; margin-top: 20px;">
                  <el-table-column prop="property" label="属性" width="150" />
                  <el-table-column prop="type" label="类型" width="120" />
                  <el-table-column prop="default" label="默认值" width="100" />
                  <el-table-column prop="description" label="说明" />
                </el-table>
              </div>
            </el-tab-pane>

            <el-tab-pane label="完整示例" name="example">
              <div class="tab-content">
                <h3>📝 完整配置示例</h3>
                <pre><code>// src/config/micro/menu/menuData.ts
export const localMenuData: MenuItem[] = [
  // 相对路径微应用示例
  {
    id: 'local-user',
    title: '用户管理',
    icon: 'fa-solid fa-users',
    url: '/user', // 相对路径
    meta: {
      isMicroApp: true,
      description: '用户管理模块',
      requireAuth: true,
      params: {
        theme: 'light',
        lang: 'zh-CN',
      },
    },
  },
  
  // 外部URL微应用示例
  {
    id: 'external-dashboard',
    title: '外部仪表盘',
    icon: 'fa-solid fa-chart-bar',
    url: 'https://dashboard.example.com',
    meta: {
      isMicroApp: true,
      description: '外部仪表盘系统',
      iframeConfig: {
        sandbox: 'allow-same-origin allow-scripts allow-forms',
        allowFullscreen: true,
      },
      params: {
        token: 'auto-generated',
      },
    },
  },
  
  // 多级菜单示例
  {
    id: 'system',
    title: '系统管理',
    icon: 'fa-solid fa-cog',
    children: [
      {
        id: 'system-settings',
        title: '系统设置',
        url: '/settings',
        meta: {
          isMicroApp: true,
          requireAuth: true,
        },
      },
      {
        id: 'system-logs',
        title: '系统日志',
        url: '/logs',
        meta: {
          isMicroApp: true,
          requireAuth: true,
        },
      },
    ],
  },
];</code></pre>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-card>

      <!-- 3. 动态路由约定开发方式 -->
      <el-card id="dynamic-routes" class="section-card">
        <template #header>
          <h2>🚗 3. 动态路由约定开发方式</h2>
        </template>

        <div class="section-content">
          <el-alert
            title="约定式路由"
            type="warning"
            :closable="false"
            show-icon
            style="margin-bottom: 20px"
          >
            本脚手架采用约定式路由，根据文件系统自动生成路由配置。
          </el-alert>

          <el-tabs v-model="routeTab">
            <el-tab-pane label="路由约定" name="convention">
              <div class="tab-content">
                <h3>📁 文件系统约定</h3>
                <p>路由根据 <code>src/pages/</code> 目录下的文件结构自动生成：</p>
                
                <h4>🏷️ 基础约定</h4>
                <el-table :data="routeConventions" border style="width: 100%; margin-top: 20px;">
                  <el-table-column prop="file" label="文件路径" width="300" />
                  <el-table-column prop="route" label="生成路由" width="200" />
                  <el-table-column prop="description" label="说明" />
                </el-table>

                <h4 style="margin-top: 30px;">🔀 动态路由约定</h4>
                <p>使用下划线前缀表示动态参数：</p>
                <el-table :data="dynamicRouteConventions" border style="width: 100%; margin-top: 20px;">
                  <el-table-column prop="file" label="文件路径" width="300" />
                  <el-table-column prop="route" label="生成路由" width="200" />
                  <el-table-column prop="param" label="参数名" width="120" />
                  <el-table-column prop="description" label="说明" />
                </el-table>
              </div>
            </el-tab-pane>

            <el-tab-pane label="嵌套路由" name="nested">
              <div class="tab-content">
                <h3>🏗️ 嵌套路由开发</h3>
                
                <h4>📂 嵌套结构示例</h4>
                <pre><code>src/pages/micro-app/
├── Index.vue               # 微应用容器 (/micro-app)
├── user/
│   ├── Index.vue          # 用户主页 (/micro-app/user)
│   └── profile/
│       └── Index.vue      # 用户资料 (/micro-app/user/profile)
└── system/
    ├── Index.vue          # 系统主页 (/micro-app/system)
    └── _id/
        └── Index.vue      # 动态系统页 (/micro-app/system/:id)</code></pre>

                <h4>🎯 父组件要求</h4>
                <p>嵌套路由的父组件必须包含 <code>&lt;router-view&gt;</code>：</p>
                <pre><code>// src/pages/micro-app/user/Index.vue
&lt;template&gt;
  &lt;div class="user-layout"&gt;
    &lt;div class="user-header"&gt;
      &lt;h1&gt;用户管理&lt;/h1&gt;
    &lt;/div&gt;
    
    &lt;div class="user-content"&gt;
      &lt;!-- 子路由渲染位置 --&gt;
      &lt;router-view /&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>

                <h4>🔄 路由导航</h4>
                <p>在微应用内部进行路由跳转：</p>
                <pre><code>// 在微应用组件中导航
import { useRouter } from 'vue-router';

const router = useRouter();

// 跳转到用户资料页
router.push('/micro-app/user/profile');

// 带参数跳转
router.push('/micro-app/system/123');</code></pre>
              </div>
            </el-tab-pane>

            <el-tab-pane label="路由配置" name="config">
              <div class="tab-content">
                <h3>⚙️ 自定义路由配置</h3>
                <p>
                  除了约定式路由，还可以通过 <code>index.js</code> 文件自定义路由配置：
                </p>

                <h4>📄 配置文件</h4>
                <pre><code>// src/pages/micro-app/index.js
export default {
  // 标记为微应用框架页面
  isMicroAppFrame: true,
  
  // 页面标题
  title: '微应用框架',
  
  // 页面描述
  description: '微应用容器框架页面',
  
  // 是否需要认证
  requireAuth: false,
};</code></pre>

                <h4>🔧 路由生成器配置</h4>
                <p>路由生成器会自动识别以下标记：</p>
                <ul>
                  <li>
                    <code>isMicroAppFrame: true</code> - 标记为微应用框架页面
                  </li>
                  <li>
                    组件内容包含 <code>MicroAppPage</code> - 自动检测微应用框架
                  </li>
                  <li>
                    文件路径在 <code>micro-app</code> 目录下 - 自动归类为微应用路由
                  </li>
                </ul>

                <h4>🚦 路由守卫</h4>
                <pre><code>// 路由守卫示例
router.beforeEach((to, from, next) => {
  // 检查微应用访问权限
  if (to.meta?.requireAuth && !isAuthenticated()) {
    next('/login');
    return;
  }
  
  // 检查微应用框架页面
  if (to.meta?.isMicroAppFrame) {
    console.log('进入微应用框架页面:', to.path);
  }
  
  next();
});</code></pre>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-card>

      <!-- 4. 实践示例 -->
      <el-card id="examples" class="section-card">
        <template #header>
          <h2>💡 4. 实践示例</h2>
        </template>

        <div class="section-content">
          <el-tabs v-model="exampleTab">
            <el-tab-pane label="快速开始" name="quickstart">
              <div class="tab-content">
                <h3>🚀 快速创建微应用</h3>
                
                <h4>步骤 1: 创建页面文件</h4>
                <pre><code># 创建新的微应用目录
mkdir src/pages/micro-app/my-app

# 创建页面文件
touch src/pages/micro-app/my-app/Index.vue</code></pre>

                <h4>步骤 2: 编写页面组件</h4>
                <pre><code>// src/pages/micro-app/my-app/Index.vue
&lt;template&gt;
  &lt;div class="my-app"&gt;
    &lt;el-card&gt;
      &lt;template #header&gt;
        &lt;h2&gt;我的应用&lt;/h2&gt;
      &lt;/template&gt;
      
      &lt;p&gt;这是我的第一个微应用！&lt;/p&gt;
      
      &lt;el-button type="primary" @click="handleClick"&gt;
        点击测试
      &lt;/el-button&gt;
    &lt;/el-card&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
  import { ElMessage } from 'element-plus';
  
  const handleClick = () => {
    ElMessage.success('微应用功能正常！');
  };
&lt;/script&gt;

&lt;style scoped&gt;
  .my-app {
    padding: 20px;
  }
&lt;/style&gt;</code></pre>

                <h4>步骤 3: 添加菜单配置</h4>
                <pre><code>// src/config/micro/menu/menuData.ts
export const localMenuData: MenuItem[] = [
  // ... 其他菜单项
  
  {
    id: 'my-app',
    title: '我的应用',
    icon: 'fa-solid fa-star',
    url: '/my-app', // 对应文件路径
    meta: {
      isMicroApp: true,
      description: '我的第一个微应用',
      requireAuth: false,
    },
  },
];</code></pre>

                <h4>步骤 4: 访问测试</h4>
                <p>访问 <code>/micro-app</code> 页面，在左侧菜单中可以看到新添加的"我的应用"菜单项。</p>
              </div>
            </el-tab-pane>

            <el-tab-pane label="进阶示例" name="advanced">
              <div class="tab-content">
                <h3>🎯 进阶开发示例</h3>
                
                <h4>📊 带状态管理的微应用</h4>
                <div class="code-block" v-html="dashboardExample"></div>

                <h4>🔗 微应用间通信</h4>
                <pre><code>// 使用事件总线进行微应用间通信
import { EventBus } from '@/utils/eventBus';

// 发送事件
EventBus.emit('user-updated', { id: 123, name: '张三' });

// 监听事件
EventBus.on('user-updated', (user) => {
  console.log('用户信息更新:', user);
  // 更新当前微应用的数据
});</code></pre>

                <h4>🎨 样式隔离</h4>
                <pre><code>// 使用CSS Modules或scoped样式确保样式隔离
&lt;style scoped&gt;
  .dashboard {
    padding: 20px;
    background: #f5f5f5;
  }
  
  .stat-item {
    text-align: center;
  }
  
  .stat-value {
    font-size: 24px;
    font-weight: bold;
    color: #409eff;
  }
  
  .stat-title {
    color: #666;
    margin-top: 8px;
  }
&lt;/style&gt;</code></pre>
              </div>
            </el-tab-pane>

            <el-tab-pane label="调试工具" name="debug">
              <div class="tab-content">
                <h3>🔧 调试和开发工具</h3>
                
                <h4>📋 路由调试</h4>
                <p>访问 <code>/micro-app/debug/routes</code> 查看自动生成的路由列表：</p>
                <ul>
                  <li>查看所有自动生成的路由</li>
                  <li>检查嵌套路由结构</li>
                  <li>测试路由跳转功能</li>
                </ul>

                <h4>🏠 微应用状态</h4>
                <p>访问 <code>/micro-app/debug/micro-apps</code> 查看微应用状态：</p>
                <ul>
                  <li>当前活动的微应用</li>
                  <li>菜单配置信息</li>
                  <li>路由映射状态</li>
                </ul>

                <h4>🛠️ 开发建议</h4>
                <el-alert title="最佳实践" type="success" :closable="false">
                  <ul>
                    <li>使用TypeScript提供更好的类型安全</li>
                    <li>遵循组件化开发原则</li>
                    <li>合理使用Vue 3 Composition API</li>
                    <li>注意样式隔离，避免全局样式污染</li>
                    <li>充分利用Element Plus组件库</li>
                  </ul>
                </el-alert>

                <h4>🚨 常见问题</h4>
                <el-collapse>
                  <el-collapse-item title="页面无法显示" name="1">
                    <p>检查以下几点：</p>
                    <ul>
                      <li>文件路径是否正确</li>
                      <li>菜单配置中的url是否与文件路径匹配</li>
                      <li>是否添加了正确的菜单配置</li>
                    </ul>
                  </el-collapse-item>
                  
                  <el-collapse-item title="样式不生效" name="2">
                    <p>可能的原因：</p>
                    <ul>
                      <li>没有使用scoped样式导致样式冲突</li>
                      <li>CSS优先级问题</li>
                      <li>Element Plus主题配置影响</li>
                    </ul>
                  </el-collapse-item>
                  
                  <el-collapse-item title="路由跳转不正确" name="3">
                    <p>排查步骤：</p>
                    <ul>
                      <li>确认路由路径格式正确</li>
                      <li>检查是否在微应用框架内</li>
                      <li>使用调试工具查看路由配置</li>
                    </ul>
                  </el-collapse-item>
                </el-collapse>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-card>

      <!-- 相关链接 -->
      <el-card class="links-card">
        <template #header>
          <h2>🔗 相关链接</h2>
        </template>
        <div class="links-grid">
          <div class="link-item" @click="goToPage('/micro-app/demo/micro-frontend')">
            <i class="fa-solid fa-presentation-screen"></i>
            <span>微前端演示</span>
          </div>
          <div class="link-item" @click="goToPage('/micro-app/debug/routes')">
            <i class="fa-solid fa-list-check"></i>
            <span>路由调试</span>
          </div>
          <div class="link-item" @click="goToPage('/micro-app/debug/micro-apps')">
            <i class="fa-solid fa-bug"></i>
            <span>微应用调试</span>
          </div>
          <div class="link-item" @click="goToPage('/micro-app/example')">
            <i class="fa-solid fa-code"></i>
            <span>示例页面</span>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';

  const router = useRouter();

  // Tab状态
  const integrationTab = ref('relative');
  const menuTab = ref('structure');
  const routeTab = ref('convention');
  const exampleTab = ref('quickstart');

  // 配置选项数据
  const configOptions = ref([
    { property: 'id', type: 'string', required: true, description: '菜单的唯一标识符，用于区分不同的菜单项' },
    { property: 'title', type: 'string', required: true, description: '在菜单中显示的标题文本' },
    { property: 'icon', type: 'string', required: false, description: 'FontAwesome图标类名，如 "fa-solid fa-home"' },
    { property: 'path', type: 'string', required: false, description: '本地路由路径，用于非微应用的普通页面跳转' },
    { property: 'url', type: 'string', required: false, description: '微应用URL，相对路径或完整URL' },
    { property: 'children', type: 'MenuItem[]', required: false, description: '子菜单列表，用于创建多级菜单结构' },
    { property: 'meta', type: 'object', required: false, description: '元数据配置对象，包含微应用相关配置' },
  ]);

  const metaOptions = ref([
    { property: 'isMicroApp', type: 'boolean', default: 'false', description: '标记是否为微应用，true时在微应用容器中展示' },
    { property: 'iframeConfig', type: 'object', default: '{}', description: 'iframe相关配置，如sandbox、allowFullscreen等' },
    { property: 'params', type: 'object', default: '{}', description: '传递给微应用的参数对象' },
    { property: 'requireAuth', type: 'boolean', default: 'false', description: '是否需要用户认证才能访问' },
    { property: 'hidden', type: 'boolean', default: 'false', description: '是否在菜单中隐藏该项' },
    { property: 'description', type: 'string', default: '""', description: '菜单项的描述信息，用于提示或文档' },
  ]);

  // 路由约定数据
  const routeConventions = ref([
    { file: 'pages/micro-app/Index.vue', route: '/micro-app', description: '微应用容器主页' },
    { file: 'pages/micro-app/user/Index.vue', route: '/micro-app/user', description: '用户管理微应用' },
    { file: 'pages/micro-app/user/profile/Index.vue', route: '/micro-app/user/profile', description: '用户资料子页面' },
    { file: 'pages/dashboard/Index.vue', route: '/dashboard', description: '普通页面路由' },
  ]);

  const dynamicRouteConventions = ref([
    { file: 'pages/user/_id/Index.vue', route: '/user/:id', param: 'id', description: '动态用户页面' },
    { file: 'pages/micro-app/system/_id/Index.vue', route: '/micro-app/system/:id', param: 'id', description: '动态系统页面' },
    { file: 'pages/blog/_category/_slug/Index.vue', route: '/blog/:category/:slug', param: 'category, slug', description: '多参数动态路由' },
  ]);

  // 导航到指定页面
  const goToPage = (path: string) => {
    router.push(path);
  };

  // 滚动到指定章节
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 代码示例（避免模板解析冲突）
  const dashboardExample = `<pre><code>// src/pages/micro-app/dashboard/Index.vue
&lt;template&gt;
  &lt;div class="dashboard"&gt;
    &lt;el-row :gutter="20"&gt;
      &lt;el-col :span="6" v-for="item in stats" :key="item.title"&gt;
        &lt;el-card&gt;
          &lt;div class="stat-item"&gt;
            &lt;div class="stat-value"&gt;&#123;&#123; item.value &#125;&#125;&lt;/div&gt;
            &lt;div class="stat-title"&gt;&#123;&#123; item.title &#125;&#125;&lt;/div&gt;
          &lt;/div&gt;
        &lt;/el-card&gt;
      &lt;/el-col&gt;
    &lt;/el-row&gt;
    
    &lt;router-view /&gt; &lt;!-- 子路由 --&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
  import { ref, onMounted } from 'vue';
  import { api } from '@/utils/request';
  
  const stats = ref([]);
  
  const loadStats = async () => {
    try {
      const response = await api.get('/api/dashboard/stats');
      stats.value = response.data;
    } catch (error) {
      console.error('加载统计数据失败:', error);
    }
  };
  
  onMounted(() => {
    loadStats();
  });
&lt;/script&gt;</code></pre>`;
</script>

<style scoped lang="less">
  .micro-app-guide {
    min-height: 100vh;
    background: #f5f5f5;
    
    .guide-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      
      .guide-header {
        text-align: center;
        margin-bottom: 30px;
        
        h1 {
          margin: 0 0 10px 0;
          color: #2c3e50;
          font-size: 2.5em;
        }
        
        .guide-subtitle {
          color: #7f8c8d;
          font-size: 1.2em;
          margin: 0;
        }
      }
      
      .section-card {
        margin-bottom: 30px;
        border-radius: 8px;
        box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
        
        :deep(.el-card__header) {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 8px 8px 0 0;
          
          h2 {
            margin: 0;
            font-size: 1.5em;
          }
        }
        
        .section-content {
          .tab-content {
            h3 {
              color: #2c3e50;
              margin-bottom: 20px;
              padding-bottom: 10px;
              border-bottom: 2px solid #ecf0f1;
            }
            
            h4 {
              color: #34495e;
              margin: 25px 0 15px 0;
            }
            
            pre {
              background: #2d3748;
              color: #e2e8f0;
              padding: 20px;
              border-radius: 8px;
              overflow-x: auto;
              margin: 15px 0;
              
              code {
                font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
                font-size: 14px;
                line-height: 1.6;
              }
            }
            
            ol, ul {
              padding-left: 25px;
              
              li {
                margin: 8px 0;
                line-height: 1.6;
              }
            }
            
            p {
              line-height: 1.8;
              color: #34495e;
              margin: 15px 0;
            }

            .code-block {
              :deep(pre) {
                background: #2d3748;
                color: #e2e8f0;
                padding: 20px;
                border-radius: 8px;
                overflow-x: auto;
                margin: 15px 0;
                
                code {
                  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
                  font-size: 14px;
                  line-height: 1.6;
                }
              }
            }
          }
        }
      }
      
      .navigation-card {
        margin-bottom: 30px;
        
        .navigation-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          
          .nav-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px;
            background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
            color: white;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
              transform: translateY(-5px);
              box-shadow: 0 8px 25px rgba(116, 185, 255, 0.3);
            }
            
            i {
              font-size: 2em;
              margin-bottom: 10px;
            }
            
            span {
              font-weight: 500;
              font-size: 1.1em;
            }
          }
        }
      }
      
      .links-card {
        :deep(.el-card__header) {
          background: linear-gradient(135deg, #fd79a8 0%, #e84393 100%);
          color: white;
          
          h2 {
            margin: 0;
          }
        }
        
        .links-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          
          .link-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 15px;
            background: #f8f9fa;
            border: 2px solid #e9ecef;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
              background: #e9ecef;
              border-color: #74b9ff;
              transform: translateY(-2px);
            }
            
            i {
              font-size: 1.5em;
              color: #74b9ff;
              margin-bottom: 8px;
            }
            
            span {
              font-weight: 500;
              color: #2c3e50;
            }
          }
        }
      }
    }
  }
  
  // 响应式设计
  @media (max-width: 768px) {
    .micro-app-guide {
      .guide-container {
        padding: 10px;
        
        .guide-header h1 {
          font-size: 2em;
        }
        
        .navigation-grid,
        .links-grid {
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 10px;
        }
      }
    }
  }
</style>
