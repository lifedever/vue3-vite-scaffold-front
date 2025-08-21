<script setup lang="ts">
  import _sumBy from 'lodash/sumBy.js';
  import { computed } from 'vue';

  interface Props {
    numbers: number[];
  }

  const props = withDefaults(defineProps<Props>(), {
    numbers: () => [],
  });

  const sum = computed(() => _sumBy(props.numbers, o => Number(o || 0)));
</script>

<template>
  <span>
    {{ sum }}
  </span>
</template>

<style scoped lang="less"></style>
