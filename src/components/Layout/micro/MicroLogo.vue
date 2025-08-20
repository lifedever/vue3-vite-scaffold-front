<script setup lang="ts">
  import { getAppName } from '@/utils/common.ts';
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';
  import { useRouter } from 'vue-router';
  const router = useRouter();

  /**
   * 回首页
   */
  const handleRouteHome = () => {
    router.push('/')
  };
</script>

<template>
  <div class="micro-logo" @click="handleRouteHome">
    <div class="logo-icon">
      <FontAwesomeIcon
        icon="fa-solid fa-th-large"
        style="font-size: 28px; color: #1890ff"
      />
    </div>
    <div class="logo-text" v-if="false">
      {{ getAppName() }}
    </div>
  </div>
</template>

<style scoped lang="less">
  .micro-logo {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .logo-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.1);
      margin-bottom: 4px;
    }

    .logo-text {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.8);
      text-align: center;
      line-height: 1;
    }
  }
</style>
