<script setup lang="ts">
import { useRoute } from 'vue-router';
  const route = useRoute();


</script>

<template>
  <h1>你好 {{ route.params.id }}</h1>
</template>

<style scoped lang="less">

</style>