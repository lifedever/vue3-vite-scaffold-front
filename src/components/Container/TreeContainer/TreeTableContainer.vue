<script setup lang="ts">
  import { ref } from 'vue';
  import TreeContainer from '@/components/Container/TreeContainer/TreeContainer.vue';
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';

  const tableRef = ref(null);
  const props = defineProps({
    treeUrl: String,
    treeConfig: Object,
    tableConfig: Object,
    tableUrl: String,
    empty: Boolean,
    hideHead: Boolean,
    back: Boolean,
    tableQuery: Object,
    leftWidth: {
      type: [Number],
      default: 200,
    },
  });

  const emitter = defineEmits(['nodeClick']);
  const handleNodeClick = e => {
    emitter('nodeClick', e);
  };

  const reloadTable = () => {
    tableRef.value.reload();
  };

  const searchTable = query => {
    tableRef.value.search(query);
  };

  defineExpose({ reloadTable, searchTable });
</script>

<template>
  <tree-container
    :hide-head="hideHead"
    :back="back"
    :url="treeUrl"
    :config="treeConfig"
    @node-click="handleNodeClick"
    main-no-pad
    :left-width="leftWidth"
  >
    <template v-slot:headRight>
      <slot name="headRight"></slot>
    </template>

    <div
      v-if="$slots.head"
      class="tree-table-head"
      :style="{ left: leftWidth + 10 + 'px' }"
    >
      <slot name="head"></slot>
    </div>

    <el-empty v-if="empty">
      <template #description>
        <slot name="emptyDescription"></slot>
      </template>
    </el-empty>
    <table-container
      ref="tableRef"
      v-else
      hide-head
      :url="tableUrl"
      :query="tableQuery"
      :config="tableConfig"
    >
      <slot></slot>
    </table-container>
  </tree-container>
</template>

<style scoped lang="less">
  .tree-table-head {
    position: absolute;
    top: 15px;
    right: 20px;
    left: 210px;
  }
</style>