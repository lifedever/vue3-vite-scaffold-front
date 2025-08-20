<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';
  import { getQuery } from '@/utils/common.js';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      mobile: undefined,
      ip: undefined,
      pageType: 'all',
      success: 'all',
      sort: undefined,
      prop: undefined,
    },
  });
  const handleSearch = () => {
    const query = Object.assign({}, {}, data.query);
    tableRef.value.search(getQuery(query));
  };
  const handleSortChange = e => {
    data.query.sort = e.order
    data.query.prop = e.prop
    handleSearch()
  }
</script>
<template>
  <table-container url="/api/admin/wechat/users/statistics" ref="tableRef" @sort-change="handleSortChange">
    <template v-slot:headRight>
      <ks-search @search="handleSearch">
        <text-block>
          <el-input
            style="width: 160px"
            class="mar-right-xs"
            placeholder="搜索手机号"
            v-model="data.query.mobile"
          ></el-input>
        </text-block>
      </ks-search>
    </template>
    <el-table-column
      fixed="left"
      label="手机号"
      width="120px"
      prop="mobile"
    ></el-table-column>
    <el-table-column
      fixed="left"
      label="注册时间"
      width="200px"
      sortable="custom"
      prop="createdDate"
    ></el-table-column>
    <el-table-column
      label="扫码成功次数"
      min-width="180px"
      prop="scanSuccessCount"
      sortable="custom"
    ></el-table-column>
    <el-table-column
      sortable="custom"
      label="扫码失败次数"
      min-width="180px"
      prop="scanFailCount"
    ></el-table-column>

  </table-container>
</template>

<style scoped lang="less"></style>
