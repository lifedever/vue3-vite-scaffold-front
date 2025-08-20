<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { reactive, ref } from 'vue';
  import { useModal } from '@/components/Modal/index.js';
  import { get } from '@/core/request.js';
  import { useMessage } from '@/utils/ksMsg.js';

  const tableRef = ref(null);

  const data = reactive({
    query: {
      mobile: undefined,
    },
  });
  const handleSearch = () => {
    tableRef.value.search(data.query);
  };

  const handleView = row => {
    useModal().open({
      component: () => import('./OrderDetailModal.vue'),
      modal: {
        width: 800,
        title: '订单详情',
      },
      props: {
        record: row,
      },
    });
  };

  const handleSync = () => {
    useMessage().loading();
    get(`/api/admin/wechat/user/orders/fetch`)
      .then(res => {
        tableRef.value.reload();
      })
      .finally(() => {
        useMessage().destroyLoading();
      });
  };
</script>

<template>
  <table-container
    ref="tableRef"
    title="购买记录"
    :url="`/api/admin/wechat/user/orders`"
  >
    <template v-slot:headRight>
      <text-block>
        <div>
          <el-input
            placeholder="请输入手机号"
            v-model="data.query.mobile"
          ></el-input>
        </div>
        <div class="mar-left-xs">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button type="success" @click="handleSync">同步订单</el-button>
        </div>
      </text-block>
    </template>
    <el-table-column
      label="手机号码"
      width="120px"
      prop="mobile"
    ></el-table-column>
    <el-table-column label="订单编号" prop="orderNo" width="250px"></el-table-column>
    <el-table-column label="渠道名称" prop="channelName"></el-table-column>
    <el-table-column label="金额" width="120px" prop="amount"></el-table-column>
    <el-table-column label="退货金额" width="120px" prop="refoundAmount"></el-table-column>
    <el-table-column label="同步时间" prop="fetchDate"></el-table-column>
    <s-table-column-boolean label="无效订单" prop="invalid" width="80px"></s-table-column-boolean>
    <el-table-column label="订单详情" align="center" width="100px">
      <template v-slot="{ row }">
        <el-link type="primary" @click="handleView(row)">查看</el-link>
      </template>
    </el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
