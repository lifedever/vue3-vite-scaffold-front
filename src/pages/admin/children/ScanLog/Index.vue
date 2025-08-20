<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnJson from '@/components/Table/STableColumnJson.vue';
  import { getQuery } from '@/utils/common.js';
  import KsSearch from '@/components/Other/KsSearch.vue';
  import { DrawStatus } from '@/utils/const.js';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      mobile: undefined,
      keyword: undefined,
      dateRange: [],
    },
  });
  const handleSearch = () => {
    tableRef.value.search(getQuery(data.query));
  };
</script>
<template>
  <table-container url="/api/admin/scan/logs" ref="tableRef">
    <template v-slot:headRight>
      <ks-search @search="handleSearch">
        <el-date-picker
          style="width: 240px; height: 36px"
          type="daterange"
          v-model="data.query.dateRange"
          value-format="YYYY-MM-DD"
          format="YYYY-MM-DD"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          class="mar-right-xs"
        ></el-date-picker>
        <el-input
          style="width: 200px"
          class="mar-right-xs"
          placeholder="搜索手机号"
          v-model="data.query.mobile"
        ></el-input>
        <el-input
          style="width: 200px"
          placeholder="搜索关键词"
          v-model="data.query.keyword"
        ></el-input>
      </ks-search>
    </template>
    <el-table-column
      width="120px"
      label="手机号"
      prop="scanLog.mobile"
      fixed="left"
    ></el-table-column>
    <el-table-column
      min-width="80px"
      label="活动Id"
      align="center"
      prop="scanLog.actId"
    ></el-table-column>
    <el-table-column
      min-width="350px"
      label="获得物码"
      prop="scanLog.markCode.code"
    ></el-table-column>
    <el-table-column min-width="100px" align="center" label="抽奖状态">
      <template v-slot="{ row }">
        <el-tag
          v-if="
            !row.scanLog.prizeLog ||
            row.scanLog.prizeLog.drawStatus === DrawStatus.Failed.id
          "
          type="info"
        >
          抽奖失败
        </el-tag>
        <el-tag
          v-else-if="row.scanLog.prizeLog.drawStatus === DrawStatus.NotWin.id"
          type="warning"
        >
          未中奖
        </el-tag>
        <el-tag
          v-else-if="row.scanLog.prizeLog.drawStatus === DrawStatus.Won.id"
          type="success"
        >
          已中奖
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column width="220px" label="奖品名称">
      <template v-slot="{ row }">
        <el-tooltip placement="top" :content="row.scanLog.prizeLog?.id">
          {{
            row.scanLog.prizeLog?.prize?.name || row.scanLog.prizeLog?.prizeName
          }}
        </el-tooltip>
      </template>
    </el-table-column>
    <s-table-column-json
      min-width="320px"
      label="物码校验返回值"
      prop="markCodeResult"
    ></s-table-column-json>
    <el-table-column
      width="180px"
      label="扫码时间"
      prop="scanLog.createdDate"
      fixed="right"
    ></el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
