<template>
  <base-container no-pad :back="back" :hide-head="hideHead">
    <template v-slot:headRight>
      <slot name="headRight"></slot>
    </template>
    <div class="tree-container">
      <div
        class="left"
        v-loading="data.loading"
        :style="{ width: leftWidth + 'px' }"
      >
        <el-tree
          ref="treeRef"
          :data="data.items"
          v-bind="treeConfig"
          @node-click="handleNodeClick"
        />
      </div>
      <div :class="['main', mainNoPad ? 'no-pad' : '']">
        <slot></slot>
      </div>
    </div>
  </base-container>
</template>

<script setup lang="ts">
  import BaseContainer from '@/components/Container/BaseContainer/BaseContainer.vue';
  import { get } from '@/core/request';
  import { computed, onMounted, reactive, ref, watch } from 'vue';

  const props = defineProps({
    url: String,
    config: Object,
    mainNoPad: Boolean,
    hideHead: Boolean,
    back: Boolean,
    leftWidth: {
      type: [Number, String],
      default: 200,
    },
  });

  const treeRef = ref(null);

  const treeConfig = computed(() =>
    Object.assign(
      {},
      {
        nodeKey: 'id',
        'expand-on-click-node': false,
        'highlight-current': true,
        'default-expanded-keys': data.items.map(o => o.id),
      },
      props.config
    )
  );
  const data = reactive({
    loading: false,
    items: [],
    currentNode: undefined,
  });

  const loadTreeData = () => {
    data.loading = true;
    get(props.url)
      .then(items => {
        data.items = items;
      })
      .finally(() => {
        data.loading = false;
      });
  };

  const emitter = defineEmits(['nodeClick']);
  const handleNodeClick = e => {
    if (data.currentNode && e && data.currentNode.id === e.id) {
      data.currentNode = undefined;
      treeRef.value.setCurrentKey(null);
      emitter('nodeClick', undefined);
    } else {
      data.currentNode = e;
      emitter('nodeClick', e);
    }
  };

  watch(
    () => props.url,
    value => {
      loadTreeData();
    },
    {
      immediate: true,
    }
  );

  onMounted(() => {});
</script>

<style scoped lang="less">
  @import '../../../assets/less/var';

  .tree-container {
    height: 100%;
    overflow: hidden;
    display: flex;
    width: 100%;

    .left,
    .main {
      padding: 15px;
      overflow: auto;
    }

    .left {
      width: 200px;
      padding-top: 0;
    }

    .main {
      flex: 1;

      &.no-pad {
        padding: 0;
      }

      :deep(.el-card) {
        padding: 0;
      }
    }
  }
</style>
