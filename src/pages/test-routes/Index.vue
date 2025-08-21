<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const currentPath = ref('');
  const allRoutes = ref([]);

  onMounted(() => {
    currentPath.value = router.currentRoute.value.path;
    allRoutes.value = router.getRoutes();
    
    console.log('🔍 当前路径:', currentPath.value);
    console.log('📋 所有路由:', allRoutes.value);
  });

  const testRoutes = [
    { path: '/user', name: '用户管理' },
    { path: '/user/profile', name: '用户资料' },
    { path: '/user/settings', name: '用户设置' },
    { path: '/system', name: '系统管理' },
    { path: '/dashboard', name: '仪表盘' },
    { path: '/debug/routes', name: '路由调试' }
  ];

  const navigateTo = (path: string) => {
    console.log(`🧭 导航到: ${path}`);
    router.push(path);
  };
</script>

<template>
  <div class="test-routes">
    <h1>路由测试页面</h1>
    
    <div class="current-info">
      <h3>当前信息</h3>
      <p><strong>当前路径:</strong> {{ $route.path }}</p>
      <p><strong>路由名称:</strong> {{ $route.name }}</p>
      <p><strong>总路由数:</strong> {{ allRoutes.length }}</p>
    </div>

    <div class="test-navigation">
      <h3>路由导航测试</h3>
      <div class="button-grid">
        <button 
          v-for="route in testRoutes" 
          :key="route.path"
          @click="navigateTo(route.path)"
          class="nav-button"
        >
          {{ route.name }} ({{ route.path }})
        </button>
      </div>
    </div>

    <div class="route-list">
      <h3>所有路由列表</h3>
      <ul>
        <li v-for="route in allRoutes" :key="route.path">
          <strong>{{ route.name || 'Unnamed' }}</strong> - {{ route.path }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.test-routes {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.current-info {
  background: #f5f5f5;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.test-navigation {
  margin-bottom: 30px;
}

.button-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 10px;
  margin-top: 15px;
}

.nav-button {
  padding: 10px 15px;
  background: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.nav-button:hover {
  background: #66b1ff;
}

.route-list {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
}

.route-list ul {
  max-height: 300px;
  overflow-y: auto;
}

.route-list li {
  margin: 5px 0;
  padding: 5px;
  background: white;
  border-radius: 4px;
}
</style>
