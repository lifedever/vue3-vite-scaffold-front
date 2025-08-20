<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      url: undefined,
      function: undefined,
      loginName: undefined,
      success: 'all',
    },
  });
  const handleSearch = () => {
    const query = Object.assign({}, {}, data.query);
    if (query.success === 'all') {
      delete query.success;
    }
    tableRef.value.search(query);
  };
</script>
<template>
  <table-container url="/api/admin/system/operation/logs" ref="tableRef">
    <template v-slot:headRight>
      <ks-search @search="handleSearch">
        <el-select v-model="data.query.success" class="mar-right-xs">
          <el-option label="全部" value="all"></el-option>
          <el-option label="成功" value="true"></el-option>
          <el-option label="失败" value="false"></el-option>
        </el-select>
        <el-input
          placeholder="账号"
          class="mar-right-xs"
          v-model="data.query.loginName"
        ></el-input>
        <el-input
          class="mar-right-xs"
          placeholder="操作功能"
          v-model="data.query.function"
        ></el-input>
        <el-input placeholder="操作路径" v-model="data.query.url"></el-input>
      </ks-search>
    </template>
    <el-table-column
      fixed="left"
      label="操作人"
      width="120px"
      prop="createdBy"
    ></el-table-column>
    <el-table-column
      fixed="left"
      label="功能"
      width="150px"
      prop="function"
    ></el-table-column>
    <el-table-column
      label="参数"
      width="280px"
      show-overflow-tooltip
      prop="params"
    ></el-table-column>
    <el-table-column
      label="请求地址"
      show-overflow-tooltip
      width="280px"
      prop="uri"
    ></el-table-column>
    <el-table-column
      label="操作IP地址"
      min-width="140px"
      prop="ipAddress"
    ></el-table-column>
    <el-table-column
      label="用户代理"
      show-overflow-tooltip
      min-width="200px"
      prop="userAgent"
    ></el-table-column>
    <s-table-column-boolean
      label="操作状态"
      width="120px"
      prop="success"
      true-text="成功"
      false-text="失败"
    ></s-table-column-boolean>

    <el-table-column
      show-overflow-tooltip
      label="错误信息"
      min-width="220px"
      prop="errorMsg"
    ></el-table-column>
    <el-table-column
      width="170px"
      align="center"
      label="操作时间"
      prop="createdDate"
      fixed="right"
    ></el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
