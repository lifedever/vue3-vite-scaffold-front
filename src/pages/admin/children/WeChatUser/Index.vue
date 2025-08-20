<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { post } from '@/core/request.js';
  import { reactive, ref } from 'vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import { useModal } from '@/components/Modal/index.js';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { useConfirm } from '@/components/Confirm/index.js';

  const data = reactive({
    query: {
      riskControl: undefined,
      mobile: undefined,
      winLottery: false,
    },
  });

  const tableRef = ref(null);

  const handleGive = row => {
    post(`/api/admin/lottery/times`, {
      source: 'ADMIN_GRANT',
      mobile: row.mobile,
    }).then(res => {
      tableRef.value.reload();
    });
  };

  const handleReset = row => {
    useModal().open({
      component: () => import('./InitUserModal.vue'),
      modal: {
        title: '初始化用户配置',
      },
      props: {
        record: row,
        callback: () => {
          tableRef.value.reload();
        },
      },
    });
  };

  const handleRemoveRiskControl = row => {
    useConfirm()
      .deleteConfirm(
        row.riskControl
          ? '确认解除当前用户的风控状态吗？'
          : '确认要对用户进行风控吗？风控后用户无法集齐卡牌。'
      )
      .then(() => {
        post(`/api/admin/wechat/users/${row.id}/riskControl`).then(() => {
          tableRef.value.reload();
        });
      });
  };

  const handleSearch = () => {
    tableRef.value.search(data.query);
  };
</script>

<template>
  <table-container
    title="活动用户"
    ref="tableRef"
    url="/api/admin/wechat/users"
  >
    <template v-slot:headRight>
      <text-block>
        <text-block>
          <div class="mar-right">
            <el-checkbox value="true" v-model="data.query.riskControl">只看被封控</el-checkbox>
          </div>

          <el-input
            placeholder="请输入手机号"
            v-model="data.query.mobile"
          ></el-input>
        </text-block>
        <div class="mar-left-xs">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
        </div>
      </text-block>
    </template>
    <el-table-column
      prop="mobile"
      width="120px"
      label="手机号"
    ></el-table-column>
    <el-table-column
      prop="nickName"
      width="120px"
      label="昵称"
    ></el-table-column>
    <el-table-column
      prop="wxOpenId"
      show-overflow-tooltip
      min-width="200px"
      label="OpenID"
    ></el-table-column>
    <el-table-column
      prop="wxUnionId"
      show-overflow-tooltip
      min-width="200px"
      label="UnionID"
    ></el-table-column>
    <s-table-column-boolean
      label="是否风控"
      width="100px"
      prop="riskControl"
    ></s-table-column-boolean>
    <el-table-column
      width="160px"
      prop="createdDate"
      label="创建时间"
    ></el-table-column>
    <el-table-column
      width="160px"
      prop="riskTime"
      label="风控时间"
    ></el-table-column>
    <el-table-column width="120" align="center" label="操作">
      <template v-slot="{ row }">
        <el-link
          :type="row.riskControl ? 'primary' : 'danger'"
          @click="handleRemoveRiskControl(row)"
        >
          <span v-if="row.riskControl">解除风控</span>
          <span v-else>风控限制</span>
        </el-link>
      </template>
    </el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>