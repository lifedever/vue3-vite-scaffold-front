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
      ip: undefined,
      pageType: 'all',
      success: 'all',
    },
  });
  const handleSearch = () => {
    const query = Object.assign({}, {}, data.query);
    if (query.success === 'all') {
      delete query.success;
    }
    if (query.pageType === 'all') {
      delete query.pageType;
    }
    tableRef.value.search(query);
  };
</script>
<template>
  <table-container url="/api/admin/daily/statistics" ref="tableRef">
    <el-table-column
      fixed="left"
      label="日期"
      width="120px"
      prop="date"
    ></el-table-column>
    <el-table-column
      label="首页访问人数"
      prop="accessUsersCount"
    ></el-table-column>
    <el-table-column
      label="首页访问次数"
      prop="accessTimes"
    ></el-table-column>

    <el-table-column
      label="扫码人数"
      prop="scanUsersCount"
    ></el-table-column>
    <el-table-column
      label="扫码次数"
      prop="scanTimes"
    ></el-table-column>


    <el-table-column
      label="抽奖人数"
      prop="prizeUsersCount"
    ></el-table-column>
    <el-table-column
      label="抽奖次数"
      prop="prizeTimes"
    ></el-table-column>

  </table-container>
</template>

<style scoped lang="less"></style>
