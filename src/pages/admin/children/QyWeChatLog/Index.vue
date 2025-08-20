<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      mobile: undefined,
    },
  });
  const handleSearch = () => {
    tableRef.value.search(data.query);
  };
</script>
<template>
  <table-container url="/api/admin/qy/wechat/logs" ref="tableRef">
    <template v-slot:headRight>
      <ks-search @search="handleSearch">
        <el-input
          placeholder="搜索手机号"
          v-model="data.query.mobile"
        ></el-input>
      </ks-search>
    </template>
    <el-table-column
      label="手机号"
      min-width="120px"
      prop="mobile"
    ></el-table-column>
    <el-table-column
      label="企微类型"
      min-width="120px"
      prop="type"
    ></el-table-column>

    <el-table-column
      label="关注时间"
      width="180px"
      prop="createdDate"
    ></el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
