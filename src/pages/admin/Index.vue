<script setup>
  import BaseLayout from '@/components/Layout/BaseLayout.vue';
  import { computed, onMounted, reactive, watch } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { useUserStore } from '@/store/modules/user.js';
  import { GetMenusByRole, Menus, Role } from '@/utils/Menus.js';
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';

  const userStore = useUserStore();
  const router = useRouter();
  const route = useRoute();

  const role = computed(() => userStore.user?.systemUser?.role);
  const isAdmin = computed(() => role.value === Role.Admin.value);
  const roleMenus = computed(() => GetMenusByRole());
  const isAccess = computed(() => {
    return (route.meta.admin && userStore.isAdminGet) || !route.meta.admin;
  });
  const menuTitle = computed(() => route.meta.title);

  const data = reactive({});

  const handleSelect = menu => {
    data.currentMenu = menu;
    router.push({
      name: menu,
    });
  };

  watch(
    () => route.name,
    value => {
      if (value === 'Admin') {
        if (roleMenus.value.length > 0) {
          const firstMenu = roleMenus.value[0];
          if (firstMenu.children) {
            router.replace({
              name: firstMenu.children[0].index,
            });
          }else {
            router.replace({
              name: firstMenu.index,
            });
          }
        }
      }
    },
    {
      immediate: true,
    }
  );

  onMounted(() => {});
</script>

<template>
  <base-layout>
    <template v-slot:mainHead>
      <div style="font-size: 16px">
        <span>{{ menuTitle }}</span>
      </div>
    </template>
    <el-container class="base-container" v-if="isAccess">
      <el-aside width="200px" style="background: #ffffff; padding: 5px 4px">
        <el-menu
          unique-opened
          style="height: calc(100vh - 120px); border-right: none"
          :default-active="route.meta.menu || route.name"
          @select="handleSelect"
        >
          <template v-for="menu in roleMenus">
            <el-sub-menu v-if="menu.children" :index="menu.index">
              <template #title>
                <span style="width: 20px; line-height: 1">
                  <font-awesome-icon :icon="menu.icon" />
                </span>
                <span>{{ menu.title }}</span>
              </template>
              <template v-for="subMenu in menu.children">
                <el-menu-item :index="subMenu.index">
                  <span>{{ subMenu.title }}</span>
                </el-menu-item>
              </template>
            </el-sub-menu>

            <el-menu-item v-else :index="menu.index">
              <template #title>
                <span style="width: 20px; line-height: 1">
                  <font-awesome-icon :icon="menu.icon" />
                </span>
                <span>{{ menu.title }}</span>
              </template>
            </el-menu-item>
          </template>
        </el-menu>
      </el-aside>
      <el-main style="padding: 0 10px">
        <router-view></router-view>
      </el-main>
    </el-container>
    <el-card
      v-else
      header="系统访问限制"
      style="
        width: 300px;
        margin-top: calc(50vh - 200px);
        margin-left: calc(50% - 150px);
      "
    >
      <el-alert type="error" :closable="false" show-icon>无访问权限</el-alert>
    </el-card>
  </base-layout>
</template>

<style scoped lang="less">
  .base-container {
    height: 100%;
  }

  :deep(.el-menu-item) {
    margin: 2px 0px;

    &.is-active {
      background: var(--el-menu-hover-bg-color);
    }
  }
</style>
