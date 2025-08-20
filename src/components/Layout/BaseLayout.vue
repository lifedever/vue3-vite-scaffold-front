<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import UserLayoutHeaderAction from '@/components/Layout/UserLayoutHeaderAction.vue';
  import { getAppName } from '@/utils/common';

  const router = useRouter();
</script>

<template>
  <div class="base-layout">
    <div class="base-header">
      <div class="left-head">
        <slot name="leftHead" v-if="$slots.leftHead"></slot>
        <div v-else>
          <el-link @click="() => router.push('/admin')">
            <span class="title">{{ getAppName() }}</span>
          </el-link>
        </div>
      </div>
      <div class="main-head">
        <slot name="mainHead"></slot>
      </div>
      <user-layout-header-action></user-layout-header-action>
    </div>
    <div class="base-body">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped lang="less">
  .base-layout {
    position: fixed;
    background: var(--im-bg-color);
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    flex-direction: column;

    .base-header {
      height: 60px;
      z-index: 1;
      background: white;
      box-shadow: var(--el-box-shadow-light);
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      padding: 0 24px;
      flex-shrink: 0;

      .main-head {
        flex: 1;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
      }

      .left-head {
        width: 500px;

        .title {
          font-size: 16px;
        }
      }
    }

    .base-body {
      overflow: auto;
      padding: 15px;
      flex-grow: 1;
    }
  }
</style>
