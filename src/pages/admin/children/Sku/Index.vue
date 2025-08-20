<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { reactive, ref } from 'vue';
  import { useModal } from '@/components/Modal/index.js';
  import { useConfirm } from '@/components/Confirm/index.js';
  import { del } from '@/core/request.js';
  import {
    QuestionAnswerLotteryRuler,
    QuestionAnswerLotteryType,
  } from '@/utils/const.js';

  const tableRef = ref(null);

  const data = reactive({
    query: {
      mobile: undefined,
    },
  });
  const handleAdd = () => {
    useModal().open({
      component: () => import('./FormModal.vue'),
      modal: {
        title: '添加商品',
      },
      props: {
        callback: () => {
          tableRef.value.reload();
        },
      },
    });
  };
  const handleEdit = row => {
    useModal().open({
      component: () => import('./FormModal.vue'),
      modal: {
        title: '编辑商品',
      },
      props: {
        record: row,
        callback: () => {
          tableRef.value.reload();
        },
      },
    });
  };

  const handleDelete = row => {
    useConfirm()
      .deleteConfirm()
      .then(() => {
        del(`/api/admin/skus/${row.id}`).then(() => {
          tableRef.value.reload();
        });
      });
  };
</script>

<template>
  <table-container ref="tableRef" :url="`/api/admin/skus`">
    <template v-slot:headRight>
      <text-block>
        <el-button type="primary" @click="handleAdd">添加商品</el-button>
      </text-block>
    </template>
    <el-table-column label="商品名称" min-width="200px" prop="name"></el-table-column>
    <el-table-column label="商品编码" width="150px" prop="id"></el-table-column>
    <el-table-column label="跳转地址" show-overflow-tooltip min-width="200px" prop="url"></el-table-column>
    <el-table-column label="数量限制" width="120px" prop="count"></el-table-column>
    <s-table-column-boolean
      width="80px"
      label="通用商品"
      prop="general"
    ></s-table-column-boolean>
    <el-table-column label="操作" width="140px" align="center">
      <template v-slot="{ row }">
        <el-link type="primary" @click="handleEdit(row)">编辑</el-link>
        <el-divider direction="vertical"></el-divider>
        <el-link type="primary" @click="handleDelete(row)">删除</el-link>
      </template>
    </el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
