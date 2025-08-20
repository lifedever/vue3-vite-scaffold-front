<script setup lang="ts">
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';

  const props = defineProps({
    icon: String,
  });
</script>

<template>
  <span>
    <font-awesome-icon :icon="icon" />
    <span class="mar-left-xs">
      <slot></slot>
    </span>
  </span>
</template>

<style scoped lang="less"></style>
