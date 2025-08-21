<script setup lang="ts">
  import { useRoute, useRouter } from 'vue-router';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';
  import { computed, onMounted, reactive } from 'vue';

  const route = useRoute();
  const router = useRouter();

  const props = defineProps({
    loading: Boolean,
    noPad: Boolean,
    hideHead: Boolean,
    back: Boolean,
    transparent: Boolean,
    title: String,
    flex: String,
    clazz: String,
  });

  const data = reactive({
    mounted: false,
    breadcrumbItems: [],
  });

  const getTitle = computed(() => {
    return props.title || route.meta.title;
  });

  onMounted(() => {
    data.mounted = true;
  });
</script>

<template>
  <el-card
    :class="[
      'height-100',
      'base-container-card',
      noPad ? 'base-container-card-no-pad' : '',
      transparent ? 'base-container-card-transparent' : '',
      flex ? 'base-container-card-flex-' + flex : '',
      clazz,
    ]"
    shadow="never"
    id="baseCard"
    element-loading-text="加载中..."
    v-loading="loading"
  >
    <template v-slot:header v-if="!hideHead">
      <div v-if="$slots.headTitle">
        <slot name="headTitle"></slot>
      </div>
      <div v-else>
        <el-breadcrumb separator=" " class="page-title">
          <el-breadcrumb-item style="font-size: 16px">
            {{ getTitle }}
          </el-breadcrumb-item>
          <el-breadcrumb-item v-if="back">
            <a
              style="cursor: pointer"
              href="#"
              class="text-primary"
              type="primary"
              @click.prevent="() => router.back()"
            >
              <text-block>
                <font-awesome-icon icon="fa-regular fa-circle-arrow-left" />
                <span class="mar-left-xs">返回上级</span>
              </text-block>
            </a>
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div>
        <slot name="headRight"></slot>
      </div>
    </template>
    <div v-if="$slots.headAction" class="header-action">
      <slot name="headAction"></slot>
    </div>
    <slot></slot>
  </el-card>
  <teleport to="#baseCard" v-if="data.mounted && $slots.footer">
    <div class="base-container-card-footer">
      <slot name="footer"></slot>
    </div>
  </teleport>
</template>

<style scoped lang="less">
  @import '../../../assets/less/var';

  .base-container-card {
    position: relative;
    padding: 18px 0px;
    border: none;
    border-radius: 0;
    display: flex;
    flex-direction: column;

    .header-action {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      margin-bottom: 20px;
    }

    > :deep(.el-card__header) {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      padding: 0 26px;
      border-bottom: none;
      margin-bottom: 10px;
      height: 40px;
    }

    > :deep(.el-card__body) {
      flex: 1;
      overflow: auto;
      padding: 0 26px;
    }

    &.base-container-card-no-pad {
      padding: 0;

      :deep(.el-card__body) {
        padding: 5px;
      }
    }

    &.base-container-card-transparent {
      padding: 0;
      background-color: transparent !important;
      box-shadow: none !important;

      :deep(.el-card__body) {
        padding: 0px;
        background-color: transparent !important;
      }

      :deep(.el-card__header) {
        background-color: transparent !important;
        border-bottom: none !important;
      }
    }

    &.base-container-card-flex-row {
      :deep(.el-card__body) {
        display: flex;
        flex-direction: row;
      }
    }

    &.base-container-card-flex-column {
      :deep(.el-card__body) {
        display: flex;
        flex-direction: column;
      }
    }

    .base-container-card-footer {
      height: 48px;
      border-top: 1px solid var(--el-border-color-light);
      display: flex;
      flex-direction: row;
      align-items: center;
      padding: 0 26px;
    }
  }

  :deep(.el-breadcrumb__item) {
    &:last-child .el-breadcrumb__inner {
      font-weight: normal;
    }
  }
</style>