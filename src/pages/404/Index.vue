<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import { onMounted, ref } from 'vue';

  const router = useRouter();
  const currentPath = ref('');

  onMounted(() => {
    currentPath.value = router.currentRoute.value.fullPath;
  });

  const goHome = () => {
    router.push('/');
  };

  const goBack = () => {
    router.back();
  };
</script>

<template>
  <div class="not-found-page">
    <div class="not-found-container">
      <div class="error-code">404</div>
      <div class="error-title">页面未找到</div>
      <div class="error-description">
        抱歉，您访问的页面
        <code>{{ currentPath }}</code>
        不存在
      </div>

      <div class="actions">
        <el-button type="primary" @click="goHome">
          <i class="fa fa-home"></i>
          返回首页
        </el-button>
        <el-button @click="goBack">
          <i class="fa fa-arrow-left"></i>
          返回上页
        </el-button>
      </div>

      <div class="debug-info">
        <details>
          <summary>💡 开发提示</summary>
          <div class="suggestions">
            <div class="suggestion-item">
              <strong>如果您想创建这个页面：</strong>
              <ol>
                <li>
                  在
                  <code>src/pages</code>
                  目录下创建对应的文件夹结构
                </li>
                <li>
                  添加
                  <code>Index.vue</code>
                  文件
                </li>
                <li>路由将自动生成</li>
              </ol>
            </div>

            <div class="suggestion-item" v-if="currentPath !== '/'">
              <strong>建议的文件路径：</strong>
              <div class="file-path">
                <code>src/pages{{ currentPath }}/Index.vue</code>
              </div>
            </div>

            <div class="suggestion-item">
              <strong>路由约定：</strong>
              <ul>
                <li>
                  <code>src/pages/user/Index.vue</code>
                  →
                  <code>/pages/user</code>
                </li>
                <li>
                  <code>src/pages/user/profile/Index.vue</code>
                  →
                  <code>/pages/user/profile</code>
                </li>
                <li>
                  <code>src/pages/dashboard/Index.vue</code>
                  →
                  <code>/pages/dashboard</code>
                </li>
              </ul>
            </div>
          </div>
        </details>
        <details>
          <summary>🔧 调试信息</summary>
          <div class="debug-content">
            <p>
              <strong>当前路径：</strong>
              {{ currentPath }}
            </p>
            <p>
              <strong>时间：</strong>
              {{ new Date().toLocaleString() }}
            </p>
          </div>
        </details>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
  .not-found-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 20px;

    .not-found-container {
      max-width: 800px;
      width: 100%;
      background: white;
      border-radius: 16px;
      padding: 40px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      text-align: center;

      .error-code {
        font-size: 120px;
        font-weight: bold;
        color: #667eea;
        line-height: 1;
        margin-bottom: 20px;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
      }

      .error-title {
        font-size: 32px;
        font-weight: 600;
        color: #333;
        margin-bottom: 16px;
      }

      .error-description {
        font-size: 16px;
        color: #666;
        margin-bottom: 40px;
        line-height: 1.6;

        code {
          background: #f5f5f5;
          padding: 2px 6px;
          border-radius: 4px;
          font-family: 'Monaco', 'Consolas', monospace;
          color: #e74c3c;
        }
      }

      .suggestions {
        text-align: left;
        background: #f8f9fa;
        border-radius: 8px;
        padding: 24px;
        margin-bottom: 32px;

        h3 {
          margin: 0 0 16px 0;
          color: #333;
          font-size: 18px;
        }

        .suggestion-item {
          margin-bottom: 20px;

          &:last-child {
            margin-bottom: 0;
          }

          strong {
            color: #333;
            display: block;
            margin-bottom: 8px;
          }

          ol,
          ul {
            margin: 8px 0;
            padding-left: 20px;

            li {
              margin: 4px 0;
              color: #666;
            }
          }

          .file-path {
            background: #e9ecef;
            color: #ecf0f1;
            padding: 12px;
            border-radius: 6px;
            font-family: 'Monaco', 'Consolas', monospace;
            font-size: 14px;
            margin-top: 8px;
          }

          code {
            background: #e9ecef;
            padding: 2px 6px;
            border-radius: 4px;
            font-family: 'Monaco', 'Consolas', monospace;
            font-size: 13px;
            color: #495057;
          }
        }
      }

      .actions {
        margin-bottom: 32px;

        .el-button {
          margin: 0 8px;
          padding: 12px 24px;

          i {
            margin-right: 8px;
          }
        }
      }

      .debug-info {
        text-align: left;

        details {
          border: 1px solid #e9ecef;
          border-radius: 6px;
          padding: 8px;
          margin: 5px 0;

          summary {
            cursor: pointer;
            font-weight: 500;
            color: #495057;
            padding: 8px;
            border-radius: 4px;
            transition: background-color 0.2s;

            &:hover {
              background-color: #f8f9fa;
            }
          }
        }

        .debug-content {
          font-family: 'Monaco', 'Consolas', monospace;
          font-size: 12px;
          color: #666;
          background: #f8f9fa;
          padding: 16px;
          border-radius: 6px;
          margin-top: 8px;

          p {
            margin: 8px 0;

            strong {
              color: #333;
            }
          }
        }
      }
    }
  }

  @media (max-width: 768px) {
    .not-found-page {
      padding: 10px;

      .not-found-container {
        padding: 20px;

        .error-code {
          font-size: 80px;
        }

        .error-title {
          font-size: 24px;
        }

        .actions {
          .el-button {
            display: block;
            width: 100%;
            margin: 8px 0;
          }
        }
      }
    }
  }
</style>
