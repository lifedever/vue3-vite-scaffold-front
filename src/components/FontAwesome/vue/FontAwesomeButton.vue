<script setup lang="ts">
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';

  const props = defineProps({
    icon: String,
    loading: Boolean,
    plain: Boolean,
    disabled: Boolean,
    size: {
      type: Number,
      default: 14,
    },
    type: {
      type: String,
      validator: value => {
        return [
          'default',
          'success',
          'warning',
          'info',
          'text',
          'link',
          'primary',
          'danger',
        ].includes(value);
      },
    },
  });
</script>

<template>
  <el-button
    class="el-button-font-awesome"
    :type="type"
    :loading="loading"
    :plain="plain"
    :disabled="disabled"
  >
    <span class="fa-button-content">
      <font-awesome-icon :icon="icon" :style="{ fontSize: size + 'px' }" />
      <span v-if="$slots.default"><slot></slot></span>
    </span>
  </el-button>
</template>

<style scoped lang="less">
  .el-button-font-awesome {
    &.is-circle {
      width: 24px;
      height: 24px;
      padding: 0;
      text-align: center;
      line-height: 32px;
    }
  }

  .fa-button-content {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-xs, 6px);
    width: 100%;

    i {
      flex-shrink: 0;
      line-height: 1;
    }

    span:not(:first-child) {
      white-space: nowrap;
    }
  }
</style>
