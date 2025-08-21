<template>
  <div class="version-page">
    <div class="version-container">
      <div class="version-header">
        <div class="version-icon">
          <font-awesome-icon icon="fa-solid fa-code-branch" />
        </div>
        <h1>版本信息</h1>
        <p class="version-subtitle">项目构建和部署详情</p>
      </div>

      <div class="version-content" v-if="versionInfo">
        <!-- 基本信息卡片 -->
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <font-awesome-icon icon="fa-solid fa-info-circle" />
              <span>基本信息</span>
            </div>
          </template>
          <div class="info-grid">
            <div class="info-item">
              <label>项目名称</label>
              <div class="value">{{ versionInfo.name }}</div>
            </div>
            <div class="info-item">
              <label>包版本</label>
              <div class="value version-badge">
                v{{ versionInfo.packageVersion }}
              </div>
            </div>
            <div class="info-item">
              <label>构建版本</label>
              <div class="value build-version">
                {{ versionInfo.buildVersion }}
              </div>
            </div>
            <div class="info-item">
              <label>构建环境</label>
              <div class="value">
                <el-tag :type="getEnvType(versionInfo.buildEnvironment)">
                  {{ versionInfo.buildEnvironment }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 构建信息卡片 -->
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <font-awesome-icon icon="fa-solid fa-hammer" />
              <span>构建信息</span>
            </div>
          </template>
          <div class="info-grid">
            <div class="info-item">
              <label>构建时间</label>
              <div class="value">{{ versionInfo.buildTime }}</div>
            </div>
            <div class="info-item">
              <label>构建时间戳</label>
              <div class="value">{{ versionInfo.buildTimestamp }}</div>
            </div>
            <div class="info-item">
              <label>距离现在</label>
              <div class="value">
                {{ getTimeAgo(versionInfo.buildTimestamp) }}
              </div>
            </div>
          </div>
        </el-card>

        <!-- Git信息卡片 -->
        <el-card
          class="info-card"
          v-if="versionInfo.git && versionInfo.git.branch"
        >
          <template #header>
            <div class="card-header">
              <font-awesome-icon icon="fa-brands fa-git-alt" />
              <span>Git信息</span>
            </div>
          </template>
          <div class="info-grid">
            <div class="info-item">
              <label>分支</label>
              <div class="value git-branch">
                <font-awesome-icon
                  icon="fa-solid fa-code-branch"
                  class="branch-icon"
                />
                {{ versionInfo.git.branch }}
              </div>
            </div>
            <div class="info-item">
              <label>提交哈希</label>
              <div class="value git-commit">{{ versionInfo.git.commit }}</div>
            </div>
            <div class="info-item" v-if="versionInfo.git.commitDate">
              <label>最后提交</label>
              <div class="value">{{ versionInfo.git.commitDate }}</div>
            </div>
          </div>
        </el-card>

        <!-- 系统信息卡片 -->
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <font-awesome-icon icon="fa-solid fa-server" />
              <span>系统信息</span>
            </div>
          </template>
          <div class="info-grid">
            <div class="info-item">
              <label>Node.js版本</label>
              <div class="value">{{ versionInfo.system.nodeVersion }}</div>
            </div>
            <div class="info-item">
              <label>平台</label>
              <div class="value">{{ versionInfo.system.platform }}</div>
            </div>
            <div class="info-item">
              <label>架构</label>
              <div class="value">{{ versionInfo.system.arch }}</div>
            </div>
          </div>
        </el-card>

        <!-- 操作按钮 -->
        <div class="version-actions">
          <font-awesome-button
            type="primary"
            icon="fa-solid fa-refresh"
            @click="refreshVersion"
          >
            刷新信息
          </font-awesome-button>

          <font-awesome-button icon="fa-solid fa-copy" @click="copyVersionInfo">
            复制信息
          </font-awesome-button>

          <font-awesome-button icon="fa-solid fa-arrow-left" @click="goBack">
            返回
          </font-awesome-button>
        </div>
      </div>

      <!-- 加载状态 -->
      <div class="loading-state" v-else-if="loading">
        <el-skeleton :rows="6" animated />
      </div>

      <!-- 错误状态 -->
      <div class="error-state" v-else>
        <el-alert
          title="无法加载版本信息"
          description="版本信息文件可能不存在或格式错误"
          type="error"
          show-icon
        />
        <el-button
          type="primary"
          @click="refreshVersion"
          style="margin-top: 20px"
        >
          重新尝试
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import { ElMessage } from 'element-plus';
  import FontAwesomeButton from '@/components/FontAwesome/vue/FontAwesomeButton.vue';
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';

  interface VersionInfo {
    name: string;
    version: string;
    buildVersion: string;
    buildTime: string;
    environment: string;
    git: {
      branch: string;
      commit: string;
      commitDate: string;
    };
  }

  const router = useRouter();
  const versionInfo = ref<VersionInfo | null>(null);
  const loading = ref(true);

  // 加载版本信息
  const loadVersionInfo = async () => {
    loading.value = true;
    try {
      // 动态导入版本信息文件
      const response = await import('@/assets/generated/version.json');
      versionInfo.value = response.default;
    } catch (error) {
      console.error('加载版本信息失败:', error);
      versionInfo.value = null;
    } finally {
      loading.value = false;
    }
  };

  // 获取环境类型样式
  const getEnvType = (env: string): string => {
    const envMap: Record<string, string> = {
      production: 'success',
      development: 'info',
      test: 'warning',
      staging: 'warning',
    };
    return envMap[env] || 'info';
  };

  // 获取时间差
  const getTimeAgo = timestamp => {
    const now = Date.now();
    const diff = now - timestamp;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}天前`;
    if (hours > 0) return `${hours}小时前`;
    if (minutes > 0) return `${minutes}分钟前`;
    return `${seconds}秒前`;
  };

  // 刷新版本信息
  const refreshVersion = () => {
    loadVersionInfo();
  };

  // 复制版本信息
  const copyVersionInfo = async () => {
    if (!versionInfo.value) return;

    const info = {
      项目名称: versionInfo.value.name,
      构建版本: versionInfo.value.buildVersion,
      构建时间: versionInfo.value.buildTime,
      构建环境: versionInfo.value.buildEnvironment,
      Git分支: versionInfo.value.git?.branch || 'N/A',
      Git提交: versionInfo.value.git?.commit || 'N/A',
    };

    const text = Object.entries(info)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      ElMessage.success('版本信息已复制到剪贴板');
    } catch (error) {
      ElMessage.error('复制失败，请手动复制');
    }
  };

  // 返回上一页
  const goBack = () => {
    router.go(-1);
  };

  onMounted(() => {
    loadVersionInfo();
  });
</script>

<style scoped>
  .version-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    padding: 40px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .version-container {
    max-width: 900px;
    width: 100%;
  }

  .version-header {
    text-align: center;
    margin-bottom: 40px;
  }

  .version-icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
  }

  .version-icon i {
    font-size: 32px;
    color: white;
  }

  .version-header h1 {
    font-size: 36px;
    color: #333;
    margin-bottom: 10px;
    font-weight: 600;
  }

  .version-subtitle {
    font-size: 16px;
    color: #666;
    margin: 0;
  }

  .version-content {
    display: grid;
    gap: 24px;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  }

  .info-card {
    border: none;
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;
  }

  .info-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 600;
    color: #333;
  }

  .card-header i {
    font-size: 18px;
    color: #667eea;
  }

  .info-grid {
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }

  .info-item {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .info-item label {
    font-size: 13px;
    color: #666;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .info-item .value {
    font-size: 15px;
    color: #333;
    font-weight: 500;
    word-break: break-all;
  }

  .version-badge {
    display: inline-block;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 600;
  }

  .build-version {
    font-family: 'Monaco', 'Menlo', monospace;
    background: #f5f5f5;
    padding: 4px 8px;
    border-radius: 6px;
    display: inline-block;
  }

  .git-branch {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .branch-icon {
    color: #f39c12;
  }

  .git-commit {
    font-family: 'Monaco', 'Menlo', monospace;
    background: #e8f5e8;
    color: #2d8659;
    padding: 4px 8px;
    border-radius: 6px;
    display: inline-block;
  }

  .version-actions {
    grid-column: 1 / -1;
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-top: 20px;
    flex-wrap: wrap;
  }

  .version-actions .el-button-font-awesome {
    min-width: 120px;
    height: 44px;
    border-radius: 22px;
    font-size: 14px;
    transition: all 0.3s ease;
  }

  .version-actions .el-button-font-awesome:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }

  .loading-state,
  .error-state {
    grid-column: 1 / -1;
    padding: 40px;
    text-align: center;
  }

  /* 响应式设计 */
  @media (max-width: 768px) {
    .version-page {
      padding: 20px 16px;
    }

    .version-content {
      grid-template-columns: 1fr;
    }

    .info-grid {
      grid-template-columns: 1fr;
    }

    .version-header h1 {
      font-size: 28px;
    }

    .version-actions {
      flex-direction: column;
      align-items: center;
    }

    .version-actions .el-button-font-awesome {
      width: 100%;
      max-width: 200px;
    }
  }

  @media (max-width: 480px) {
    .version-icon {
      width: 60px;
      height: 60px;
    }

    .version-icon i {
      font-size: 24px;
    }

    .version-header h1 {
      font-size: 24px;
    }

    .version-subtitle {
      font-size: 14px;
    }
  }
</style>
