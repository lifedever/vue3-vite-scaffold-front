<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';
  import STableColumnJson from '@/components/Table/STableColumnJson.vue';
  import { useConfirm } from '@/components/Confirm/index.js';
  import { downloadFile, post } from '@/core/request.js';
  import { useMessage } from '@/utils/ksMsg.js';
  import { useModal } from '@/components/Modal/index.js';
  import { CheckPermission, Permission } from '@/utils/Menus.js';

  const tableRef = ref(null);
  const data = reactive({
    currentPage: 0,
  });
  const handleSearch = () => {
    const query = Object.assign({}, {}, data.query);
    if (query.type === 'all') {
      query.type = '';
    }
    tableRef.value.search(query);
  };

  const handlePush = record => {
    useConfirm()
      .confirm(
        '确认要将当前中奖记录推送至尊享礼遇吗？注意：此操作不可逆，谨慎操做'
      )
      .then(() => {
        post(`/api/admin/prize/logs/${record.prizeLog.id}/push`).then(() => {
          handleSearch();
        });
      });
  };

  const handleExport = date => {
    downloadFile({
      url: '/api/admin/prize/logs/daily/statistics/export',
      config: {
        params: {
          date,
          page: 0,
        },
      },
      fileName: '数据统计.xlsx',
    });
  };
</script>
<template>
  <table-container
    show-summary
    v-model:current-page="data.currentPage"
    :page-size="10"
    url="/api/admin/prize/logs/daily/statistics"
    ref="tableRef"
  >
    <template v-slot:headRight>
      <el-button type="primary" @click="handleExport(null)">导出全部</el-button>
    </template>
    <el-table-column
      fixed="left"
      width="100px"
      label="日期"
      prop="date"
    ></el-table-column>
    <el-table-column label="扫码人数" align="center" prop="scanUserCount"></el-table-column>
    <el-table-column label="扫码次数" align="center" prop="scanCount"></el-table-column>
    <el-table-column label="一等奖-门票" align="center">
      <el-table-column
        width="100px"
        label="获奖人数"
        prop="prize1Total"
      ></el-table-column>
      <el-table-column
        width="100px"
        label="兑奖人数"
        prop="prize1Redeemed"
      ></el-table-column>
    </el-table-column>
    <el-table-column label="二等奖-耳机" align="center">
      <el-table-column
        width="100px"
        label="获奖人数"
        prop="prize2Total"
      ></el-table-column>
      <el-table-column
        align="center"
        width="100px"
        label="兑奖人数"
        prop="prize2Redeemed"
      ></el-table-column>
    </el-table-column>
    <el-table-column label="三等奖-红包" align="center">
      <el-table-column
        align="center"
        width="100px"
        label="获奖人数"
        prop="prize3Total"
      ></el-table-column>
      <el-table-column
        align="center"
        width="100px"
        label="兑奖人数"
        prop="prize3Redeemed"
      ></el-table-column>
    </el-table-column>
    <el-table-column label="操作" width="100px" align="center" fixed="right">
      <template v-slot="{ row }">
        <el-link @click="handleExport(row.date)" type="primary">下载</el-link>
      </template>
    </el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
