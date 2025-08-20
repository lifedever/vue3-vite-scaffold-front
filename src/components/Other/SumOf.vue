<script setup lang="ts">
  import _sumBy from 'lodash/sumBy.js';
  import { computed } from 'vue';

  const props = defineProps({
    numbers: Array,
  });

  const sum = computed(() => _sumBy(props.numbers, o => Number(o || 0)));
</script>

<template>
  <span>
    {{ sum }}
  </span>
</template>

<style scoped lang="less"></style>
