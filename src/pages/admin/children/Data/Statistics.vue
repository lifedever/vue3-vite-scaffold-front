<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { onMounted, reactive } from 'vue';
  import { downloadFile, get } from '@/core/request.js';
  import TextBlock from '@/components/Other/TextBlock.vue';

  const data = reactive({
    query: {
      startDate: '2025-05-20',
    },
  });

  const loadStatistics = () => {
    get(`/api/admin/statistics/daily`, {
      params: {
        startDate: '2025-04-18',
      },
    }).then(res => {});
  };

  const handleExport = () => {
    downloadFile({
      url: '/api/admin/statistics/daily/export',
      config: {
        params: data.query,
      },
      fileName: '数据统计.xlsx',
    });
  };


  const getSummary = (data, prop, fixed = 2) =>{
    let sum = 0
    data.forEach((item) => {
      sum +=item[prop] || 0
    })
    return sum.toFixed(fixed)
  }


  const handleSummaryMethod = ({ columns, data }) => {
    console.log(columns, data);

    return [
      '',
      '合计',
      getSummary(data, 'totalVisitors', 0),
      getSummary(data, 'totalTester', 0),
      getSummary(data, 'totalOrderUsers', 0),
      getSummary(data, 'totalOrders', 0),
      getSummary(data, 'totalAmount'),
      getSummary(data, 'totalInvitedUsers', 0),
      getSummary(data, 'totalCoupon10', 0),
      getSummary(data, 'totalCoupon5try', 0),
    ]
  };

  onMounted(() => {
    //loadStatistics();
  });
</script>

<template>
  <table-container
    :summary-method="handleSummaryMethod"
    show-summary
    title="数据统计"
    url="/api/admin/statistics/daily"
    :query="data.query"
  >
    <template v-slot:headRight>
      <el-button type="primary" @click="handleExport">导出数据</el-button>
    </template>
    <el-table-column width="100px" label="日期" prop="date" align="center"></el-table-column>
    <el-table-column
      width="100px"
      label="访问人数"
      prop="totalVisitors"
    ></el-table-column>
    <el-table-column
      width="130px"
      label="活动测试人数"
      prop="totalTester"
    ></el-table-column>
    <el-table-column
      width="130px"
      label="下单人数"
      prop="totalOrderUsers"
    ></el-table-column>
    <el-table-column
      width="140px"
      label="下单订单总量"
      prop="totalOrders"
    ></el-table-column>
    <el-table-column width="130px" label="交易总金额" prop="totalAmount">
      <template v-slot="{ row }">
        {{ (row.totalAmount || 0.0).toFixed(2) }}
      </template>
    </el-table-column>
    <el-table-column
      width="130px"
      label="分享好友人数"
      prop="totalInvitedUsers"
    ></el-table-column>
    <el-table-column
      width="180px"
      label="10元优惠券发放数量"
      prop="totalCoupon10"
    ></el-table-column>
    <el-table-column
      width="150px"
      label="5元尝鲜券发放数量"
      prop="totalCoupon5try"
    ></el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
