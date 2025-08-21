<script setup lang="ts">
  export default {
    name: 'TextBlock',
    props: {
      spaceBetween: Boolean,
      inline: Boolean,
      alignTop: Boolean,
    },
  };
</script>

<template>

  <div
    :class="[
      'text-block',
      spaceBetween ? 'text-block-spacebetween' : '',
      inline ? 'text-block-inline' : '',
      alignTop ? 'text-block-align-top' : '',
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
