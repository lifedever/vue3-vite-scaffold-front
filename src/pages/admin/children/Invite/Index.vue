<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { post } from '@/core/request.js';
  import { ref } from 'vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import { UserType } from '@/utils/const.js';
  import { useModal } from '@/components/Modal/index.js';

  const tableRef = ref(null);

</script>

<template>
  <table-container
    title="邀请记录"
    ref="tableRef"
    url="/api/admin/wechat/users/invite/logs"
  >
    <el-table-column
      prop="sourceUserMobile"
      label="邀请者"
    ></el-table-column>
    <el-table-column
      prop="targetUserMobile"
      show-overflow-tooltip
      label="被邀请者"
    ></el-table-column>
    <el-table-column
      prop="createdDate"
      label="邀请时间"
    ></el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>