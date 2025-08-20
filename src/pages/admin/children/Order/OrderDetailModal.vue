<script setup>
  import STableList from '@/components/Table/STableList.vue';
  const props = defineProps({
    record: Object,
  })
</script>

<template>
  <s-table-list :data-source="record.subOrders">
    <el-table-column label="子单编号" prop="subOrderNo"></el-table-column>
    <el-table-column label="金额" prop="amount"></el-table-column>
    <el-table-column label="退款金额" prop="refundAmount"></el-table-column>
  </s-table-list>
</template>

<style scoped lang="less"></style>
