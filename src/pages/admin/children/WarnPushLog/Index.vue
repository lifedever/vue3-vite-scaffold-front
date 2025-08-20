<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';
  import { useModal } from '@/components/Modal/index.js';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      keyword: undefined,
    },
  });
  const handleSearch = () => {
    tableRef.value.search(data.query);
  };
</script>
<template>
  <table-container url="/api/admin/warn/push/logs" ref="tableRef">
    <el-table-column
      label="推送时间"
      width="160px"
      prop="createdDate"
      fixed="left"
    ></el-table-column>

    <el-table-column
      label="统计开始时间"
      width="160px"
      prop="startTime"
    ></el-table-column>

    <el-table-column
      label="统计截止时间"
      width="160px"
      prop="endTime"
    ></el-table-column>

    <el-table-column
      label="扫码次数"
      width="100px"
      prop="scanCount"
    ></el-table-column>
    <el-table-column
      label="扫码人数"
      width="100px"
      prop="scanUserCount"
    ></el-table-column>

    <el-table-column
      label="抽奖次数"
      width="100px"
      prop="lotteryCount"
    ></el-table-column>

    <el-table-column
      label="抽奖人数"
      width="100px"
      prop="lotteryUserCount"
    ></el-table-column>

    <el-table-column
      label="卡牌集齐人数"
      width="120px"
      prop="cardCompleteUserCount"
    ></el-table-column>
    <el-table-column
      label="SSR卡牌抽中总数量"
      width="180px"
      prop="cardSsrCount"
    ></el-table-column>
    <el-table-column
      label="封控人数"
      width="100px"
      prop="riskUserControl"
    ></el-table-column>

  </table-container>
</template>

<style scoped lang="less"></style>
