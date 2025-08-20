<script setup lang="ts">
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';

  const props = defineProps({
    icon: String,
    loading: Boolean,
    disabled: Boolean,
  });
</script>

<template>
  <el-button
    class="el-button-font-awesome-circle"
    :loading="loading"
    :disabled="disabled"
  >
    <div class="circle-icon">
      <font-awesome-icon :icon="icon" />
    </div>
    <span class="mar-left-xs" v-if="$slots.default"><slot></slot></span>
  </el-button>
</template>

<style scoped lang="less">
  @import '../../../assets/less/var';

  .el-button-font-awesome-circle {
    border-color: transparent;
    display: flex;
    flex-direction: row;
    line-height: 1;
    height: 24px;
    align-items: center;
    box-sizing: border-box;
    padding: 0;
    &:hover,
    &:active,
    &:visited,
    &:focus {
      background: transparent;

      .circle-icon {
        background: @el-color-primary-light-8;
      }
    }

    .circle-icon {
      transition: background-color 0.15s ease-in-out;
      background: @el-color-primary-light-9;
      border: 1px solid @el-color-primary-light-5;
      border-radius: 50%;
      width: 22px;
      height: 22px;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      line-height: 1;

      i {
        color: @primary-color-base;
        font-size: 12px;
      }
    }
  }
</style>
