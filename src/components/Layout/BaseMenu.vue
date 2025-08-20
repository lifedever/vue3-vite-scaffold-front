<script setup lang="ts">
  import { onMounted, reactive } from 'vue';
  import { useRoute, useRouter } from 'vue-router';

  const route = useRoute();
  const router = useRouter();

  const data = reactive({
    current: 'Project',
  });

  const handleRoute = routeName => {
    router.push({ name: routeName });
  };

  const handleRedirect = (url, target) => {
    window.open(url, target);
  };

  onMounted(() => {
    data.current = route.meta.menu;
  });
</script>

<template>
  <div>
    <el-menu :default-active="data.current" class="head-menu" mode="horizontal">
      <el-menu-item index="Responsible" @click="handleRoute('Responsible')">
        判责审核
      </el-menu-item>
    </el-menu>
  </div>
</template>

<style scoped lang="less">
  .head-menu {
    width: 510px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    border-bottom: none;

    .el-menu-item {
      padding-top: 5px;
      font-size: 16px;
    }
  }
</style>
