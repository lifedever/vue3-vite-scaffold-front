<script setup lang="ts">
  import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
  import KsModal from '@/components/Modal/KsModal.vue';
</script>

<template>
  <el-config-provider :locale="zhCn">
    <router-view>
    </router-view>
    <ks-modal></ks-modal>
  </el-config-provider>
</template>

<style scoped></style>