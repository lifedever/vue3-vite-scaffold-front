<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      execType: undefined,
      status: undefined,
    },
  });
  const handleSearch = () => {
    tableRef.value.search(data.query);
  };
</script>
<template>
  <table-container url="/api/admin/prize/log/sync/task/logs" ref="tableRef">
    <template v-slot:headRight>
      <ks-search @search="handleSearch">
        <el-select style="width: 120px" v-model="data.query.execType" clearable>
          <el-option label="手动执行" value="Manual"></el-option>
          <el-option label="用户触发" value="User"></el-option>
          <el-option label="定时执行" value="Scheduled"></el-option>
        </el-select>
        <el-select
          style="width: 120px; margin-left: 10px"
          v-model="data.query.status"
          clearable
        >
          <el-option label="运行成功" value="Success"></el-option>
          <el-option label="运行中" value="Running"></el-option>
          <el-option label="运行失败" value="Fail"></el-option>
        </el-select>
      </ks-search>
    </template>
    <el-table-column fixed="left" label="类型" width="100px" prop="type">
      <template v-slot="{ row }">
        <span class="text-success text-bold" v-if="row.type === 'Manual'">手动执行</span>
        <span class="text-warning text-bold" v-if="row.type === 'User'">用户触发</span>
        <span class="text-primary text-bold" v-if="row.type === 'Scheduled'">
          定时执行
        </span>
      </template>
    </el-table-column>
    <el-table-column
      align="center"
      fixed="left"
      label="运行状态"
      width="100px"
      prop="status"
    >
      <template v-slot="{ row }">
        <el-tag
          style="width: 70px"
          type="success"
          v-if="row.status === 'Success'"
        >
          运行成功
        </el-tag>
        <el-tag type="info" style="width: 70px" v-if="row.status === 'Running'">
          运行中
        </el-tag>
        <el-tag style="width: 70px" type="danger" v-if="row.status === 'Fail'">
          运行失败
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column
      fixed="left"
      align="center"
      label="耗时（秒）"
      width="100px"
      prop="cost"
    >
      <template v-slot="{ row }">
        {{ (row.cost / 1000).toFixed(2) }}
      </template>
    </el-table-column>
    <el-table-column
      label="用户总量"
      align="center"
      width="100px"
      prop="totalUserCount"
    ></el-table-column>
    <el-table-column
      label="创建的数量"
      align="center"
      width="120px"
      prop="createdLogCount"
    ></el-table-column>
    <el-table-column
      label="修改的数量"
      align="center"
      width="120px"
      prop="modifiedLogCount"
    ></el-table-column>
    <el-table-column
      label="用户手机号"
      width="140px"
      prop="mobile"
    ></el-table-column>
    <el-table-column
      label="错误信息"
      min-width="180px"
      prop="errorMessage"
    ></el-table-column>

    <el-table-column
      label="相关类"
      width="200px"
      prop="className"
      show-overflow-tooltip
    ></el-table-column>
    <el-table-column
      fixed="right"
      label="运行时间"
      width="180px"
      prop="createdDate"
    ></el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
