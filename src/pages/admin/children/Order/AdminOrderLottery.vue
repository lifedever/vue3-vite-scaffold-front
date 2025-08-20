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
    :url="`/api/admin/wechat/user/orders/lotteries`"
  >
    <template v-slot:headRight></template>
    <el-table-column
      label="SkuCode"
      prop="sku.id"
      width="200px"
    ></el-table-column>
    <el-table-column label="奖品名称" prop="sku.name"></el-table-column>
    <el-table-column
      label="领取数量"
      prop="count"
      width="150px"
    ></el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
