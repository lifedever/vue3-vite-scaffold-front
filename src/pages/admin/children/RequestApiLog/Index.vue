<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';
  import { useModal } from '@/components/Modal/index.js';
  import { truncateUrl } from '@/utils/common.js';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      keyword: undefined,
    },
  });
  const handleSearch = () => {
    tableRef.value.search(data.query);
  };

  const handleView = (record) => {
    useModal().open({
      component: () => import('./ApiDetail.vue'),
      modal: {
        title: '接口详情',
        width: 1200,
      },
      props: {
        record
      }
    })
  }
</script>
<template>
  <table-container url="/api/admin/request/api/logs" ref="tableRef">
    <template v-slot:headRight>
      <ks-search @search="handleSearch">
        <el-input style="width: 300px;" placeholder="关键词" v-model="data.query.keyword"></el-input>
      </ks-search>
    </template>

    <el-table-column
      align="center"
      fixed="left"
      label="请求地址"
      width="300px"
      show-overflow-tooltip
      prop="url"
    >
      <template v-slot="{row}">
        {{truncateUrl(row.url)}}
      </template>
    </el-table-column>
    <el-table-column
      align="center"
      label="Method"
      width="100px"
      show-overflow-tooltip
      prop="method"
    ></el-table-column>
    <el-table-column
      align="center"
      label="Header"
      min-width="200px"
      show-overflow-tooltip
      prop="header"
    ></el-table-column>
    <el-table-column
      align="center"
      label="Body"
      min-width="200px"
      show-overflow-tooltip
      prop="body"
    ></el-table-column>
    <el-table-column
      align="center"
      label="结果"
      min-width="200px"
      show-overflow-tooltip
      prop="result"
    ></el-table-column>
    <el-table-column
      fixed="right"
      label="请求时间"
      width="180px"
      prop="createdDate"
    ></el-table-column>
    <el-table-column label="操作" fixed="right" width="80px" align="center">
      <template v-slot="{ row }">
        <el-link type="primary" @click="handleView(row)">查看详情</el-link>
      </template>
    </el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
