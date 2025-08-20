<script setup lang="ts">
  import { getAppName } from '@/utils/common';
  import { Grid } from '@element-plus/icons-vue';
</script>

<template>
  <div class="micro-logo">
    <div class="logo-icon">
      <el-icon size="28" color="#1890ff">
        <Grid />
      </el-icon>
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
