<script setup lang="ts">
  import { computed } from 'vue';
  import { useMarkdownIt } from '@/utils/markdown.js';

  const props = defineProps({
    mdContent: {
      type: String,
      required: true,
    }
  })

  const htmlContent = computed(() => {
    if (props.mdContent) {
      return useMarkdownIt().render(props.mdContent);
    } else {
      return '无';
    }
  });

</script>

<template>
  <div class="markdown-body" v-html="htmlContent"></div>
</template>

<style scoped lang="less">

</style>
