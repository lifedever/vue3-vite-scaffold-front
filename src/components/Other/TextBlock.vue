<script setup lang="ts">
  interface Props {
    spaceBetween?: boolean;
    inline?: boolean;
    alignTop?: boolean;
  }

  const props = withDefaults(defineProps<Props>(), {
    spaceBetween: false,
    inline: false,
    alignTop: false,
  });

  defineOptions({
    name: 'TextBlock',
  });
</script>

<template>
  <div
    :class="[
      'text-block',
      props.spaceBetween ? 'text-block-spacebetween' : '',
      props.inline ? 'text-block-inline' : '',
      props.alignTop ? 'text-block-align-top' : '',
    ]"
  >
    <slot></slot>
  </div>
</template>

<style scoped lang="less">
  .text-block {
    display: flex;
    flex-direction: row;
    align-items: center;

    &.text-block-align-top {
      align-items: flex-start;
    }
    &.text-block-spacebetween {
      justify-content: space-between;
    }

    &.text-block-inline {
      display: inline-flex;
    }
  }
</style>
