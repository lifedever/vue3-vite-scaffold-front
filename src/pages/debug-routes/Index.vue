<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const allRoutes = ref([]);
  const error = ref('');

  onMounted(() => {
    try {
      allRoutes.value = router.getRoutes();
      console.log('📋 所有路由:', allRoutes.value);
      
      // 检查是否有system相关路由
      const systemRoutes = allRoutes.value.filter(route => 
        route.path.includes('system') || route.name?.toString().includes('System')
      );
      console.log('🔍 System相关路由:', systemRoutes);
      
    } catch (err) {
      error.value = err.message;
      console.error('❌ 获取路由失败:', err);
    }
  });

  const testNavigation = (path) => {
    console.log(`🧭 测试导航到: ${path}`);
    router.push(path);
  };
</script>

<template>
  <div class="debug-routes">
    <h1>路由调试页面</h1>
    
    <div v-if="error" class="error">
      <h3>错误信息:</h3>
      <p>{{ error }}</p>
    </div>

    <div class="current-info">
      <h3>当前路由信息</h3>
      <p><strong>路径:</strong> {{ $route.path }}</p>
      <p><strong>名称:</strong> {{ $route.name }}</p>
      <p><strong>总路由数:</strong> {{ allRoutes.length }}</p>
    </div>

    <div class="test-buttons">
      <h3>测试导航</h3>
      <button @click="testNavigation('/system')">测试 /system</button>
      <button @click="testNavigation('/system/1')">测试 /system/1</button>
      <button @click="testNavigation('/user')">测试 /user</button>
      <button @click="testNavigation('/user/profile')">测试 /user/profile</button>
    </div>

    <div class="routes-list">
      <h3>所有路由列表</h3>
      <div v-for="route in allRoutes" :key="route.path" class="route-item">
        <strong>{{ route.name || 'Unnamed' }}</strong> - {{ route.path }}
        <div v-if="route.children && route.children.length" class="children">
          <div v-for="child in route.children" :key="child.path" class="child-route">
            └─ {{ child.name || 'Unnamed' }} - {{ child.path }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.debug-routes {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
}

.error {
  background: #fee;
  border: 1px solid #fcc;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.current-info {
  background: #f5f5f5;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.test-buttons {
  margin-bottom: 30px;
}

.test-buttons button {
  margin: 5px;
  padding: 8px 15px;
  background: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.test-buttons button:hover {
  background: #66b1ff;
}

.routes-list {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 4px;
}

.route-item {
  margin: 10px 0;
  padding: 8px;
  background: white;
  border-radius: 4px;
  border-left: 3px solid #409EFF;
}

.children {
  margin-top: 8px;
  margin-left: 20px;
}

.child-route {
  margin: 4px 0;
  color: #666;
  font-size: 14px;
}
</style>
