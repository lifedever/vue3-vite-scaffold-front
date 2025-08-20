<script setup>
  import { reactive, ref } from 'vue';
  import { del, downloadFile } from '@/core/request.js';
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { useModal } from '@/components/Modal/index.js';
  import { useConfirm } from '@/components/Confirm/index.js';
  import { useRoute } from 'vue-router';
  import { UserType } from '@/utils/const.js';
  import { percentage } from '@/utils/common.js';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import dayjs from 'dayjs';
  import { CheckPermission, Permission } from '@/utils/Menus.js';

  const route = useRoute();
  const tableRef = ref(null);

  const data = reactive({
    totalCount: undefined,
  });

  const handleAdd = () => {
    useModal().open({
      component: () => import('./FormModal.vue'),
      modal: {
        title: '添加奖品',
        width: 600,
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
        title: '修改奖品',
        width: 600,
      },
      props: {
        record: row,
        callback: () => {
          tableRef.value.reload();
        },
      },
    });
  };

  const handleExport = () => {
    downloadFile({
      url: '/api/admin/prizes/export',
      config: {},
      fileName: `奖品列表-${dayjs().format('YYYY-MM-DD_HH-MM')}.xlsx`,
    });
  };

  const handleDelete = (row) => {
    useConfirm().deleteConfirm().then(() => {
      del(`/api/admin/prizes/${row.id}`).then(() => {
        tableRef.value.reload();
      })
    })
  }
</script>

<template>
  <table-container ref="tableRef" url="/api/admin/prizes">
    <template v-slot:headRight>
      <el-button
        type="primary"
        @click="handleAdd"
        v-if="CheckPermission(Permission.PrizeAddEdit)"
      >
        添加奖品
      </el-button>
      <el-button @click="handleExport">导出奖品</el-button>
    </template>
    <el-table-column
      fixed="left"
      align="center"
      min-width="220"
      label="奖品名称"
      prop="name"
      show-overflow-tooltip
    ></el-table-column>
    <el-table-column
      align="center"
      min-width="100"
      label="奖品编码"
      prop="code"
    ></el-table-column>
    <el-table-column
      align="center"
      min-width="150"
      label="接口侧名称"
      prop="prizeLevelName"
    ></el-table-column>
    <el-table-column align="center" min-width="100" label="类型" prop="type">
      <template v-slot="{ row }">
        <el-tag v-if="row.type === 'Physical'" type="primary">实物奖品</el-tag>
        <el-tag v-if="row.type === 'Virtual'" type="success">虚拟奖品</el-tag>
      </template>
    </el-table-column>
    <el-table-column
      min-width="100"
      label="奖品数量"
      prop="amount"
    ></el-table-column>
    <el-table-column
      prop="winAmount"
      width="150px"
      label="中奖数量"
    ></el-table-column>
    <el-table-column
      prop="contactPendingAmount"
      width="120px"
      label="待兑换数量"
    ></el-table-column>
    <el-table-column
      prop="contactRedeemedAmount"
      width="120px"
      label="兑奖成功数量"
    ></el-table-column>
    <el-table-column
      prop="contactExpiredAmount"
      width="120px"
      label="兑奖失效数量"
    ></el-table-column>
    <el-table-column
      prop="remainingAmount"
      width="110px"
      label="剩余数量"
    ></el-table-column>
    <el-table-column
      align="center"
      min-width="100"
      label="红包金额"
      prop="redPacketAmount"
    ></el-table-column>
    <el-table-column
      align="center"
      min-width="100"
      label="奖品价值"
      prop="price"
    ></el-table-column>
    <el-table-column
      align="center"
      show-overflow-tooltip
      label="奖品描述"
      prop="detail"
      min-width="200"
    ></el-table-column>
    <el-table-column
      align="center"
      min-width="170px"
      label="兑换有效时长（小时）"
      prop="redemptionHours"
    ></el-table-column>
    <el-table-column
      align="center"
      min-width="100"
      label="中诚奖品Id"
      prop="presentId"
    ></el-table-column>
    <el-table-column
      width="120px"
      fixed="right"
      align="center"
      label="操作"
      v-if="CheckPermission(Permission.PrizeAddEdit)"
    >
      <template v-slot="{ row }">
        <el-link type="primary" @click="handleEdit(row)">编辑</el-link>
        <el-divider direction="vertical"></el-divider>
        <el-link type="danger" @click="handleDelete(row)">删除</el-link>
      </template>
    </el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
