<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      mobile: undefined,
      ip: undefined,
      pageType: 'all',
      success: 'all',
    },
  });
  const handleSearch = () => {
    const query = Object.assign({}, {}, data.query);
    if (query.success === 'all') {
      delete query.success;
    }
    if (query.pageType === 'all') {
      delete query.pageType;
    }
    tableRef.value.search(query);
  };
</script>
<template>
  <table-container url="/api/admin/wechat/user/access/logs" ref="tableRef">
    <template v-slot:headRight>
      <ks-search @search="handleSearch">
        <text-block>
          <el-select
            v-model="data.query.pageType"
            class="mar-right-xs"
            style="width: 150px"
          >
            <el-option label="全部页面" value="all"></el-option>
            <el-option label="登录" value="LOGIN"></el-option>
            <el-option label="首页" value="HOME"></el-option>
            <el-option label="扫码" value="SCAN"></el-option>
            <el-option label="抽奖" value="LOTTERY"></el-option>
            <el-option label="兑换实物卡牌" value="PHYSICAL_CARD"></el-option>
          </el-select>
          <el-select v-model="data.query.success" class="mar-right-xs" style="width: 120px">
            <el-option label="全部状态" value="all"></el-option>
            <el-option label="成功" value="true"></el-option>
            <el-option label="失败" value="false"></el-option>
          </el-select>
          <el-input
            style="width: 120px"
            placeholder="IP地址"
            class="mar-right-xs"
            v-model="data.query.ip"
          ></el-input>
          <el-input
            style="width: 160px"
            class="mar-right-xs"
            placeholder="搜索手机号"
            v-model="data.query.mobile"
          ></el-input>
          <el-input
            style="width: 160px"
            placeholder="搜索关键词"
            v-model="data.query.keyword"
          ></el-input>
        </text-block>
      </ks-search>
    </template>
    <el-table-column
      fixed="left"
      label="手机号"
      width="120px"
      prop="mobile"
    ></el-table-column>
    <el-table-column
      label="UnionID"
      width="280px"
      prop="wxUnionId"
    ></el-table-column>
    <el-table-column
      label="OpenID"
      width="280px"
      prop="wxOpenId"
    ></el-table-column>
    <el-table-column
      label="ip地址"
      min-width="140px"
      prop="ip"
    ></el-table-column>
    <el-table-column
      label="Local IP"
      min-width="140px"
      prop="localIp"
    ></el-table-column>
    <el-table-column
      label="访问类型"
      min-width="120px"
      prop="pageTitle"
    ></el-table-column>
    <s-table-column-boolean
      label="操作状态"
      min-width="100px"
      prop="success"
      true-text="成功"
      false-text="失败"
    ></s-table-column-boolean>

    <el-table-column
      show-overflow-tooltip
      label="错误信息"
      min-width="220px"
      prop="errorMessage"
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
