<template>
  <div class="error-page-container error-theme-404">
    <div class="error-content">
      <!-- 404 图标 -->
      <div class="error-icon">
        <div class="error-number">4</div>
        <div class="error-zero">
          <div class="error-zero-inner"></div>
        </div>
        <div class="error-number">4</div>
      </div>
      
      <!-- 错误信息 -->
      <div class="error-message">
        <h2>页面走丢了</h2>
        <p>抱歉，您访问的页面不存在或已被移除</p>
        <p class="error-path">访问路径：<code>{{ $route.fullPath }}</code></p>
      </div>
      
      <!-- 操作按钮 -->
      <div class="error-actions">
        <el-button type="primary" @click="goHome">
          返回首页
        </el-button>
        <el-button @click="goBack">
          返回上页
        </el-button>
      </div>
      
      <!-- 装饰性元素 -->
      <div class="floating-elements">
        <div class="float-item" v-for="i in 4" :key="i" :class="`item-${i}`"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/admin')
}

const goBack = () => {
  router.go(-1)
}
</script>

<style lang="less" scoped>
@import '@/assets/less/error-page.less';
</style> 