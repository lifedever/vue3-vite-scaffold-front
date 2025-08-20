<script setup>
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import { reactive, ref } from 'vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import KsSearch from '@/components/Other/KsSearch.vue';
  import STableColumnJson from '@/components/Table/STableColumnJson.vue';
  import { useConfirm } from '@/components/Confirm/index.js';
  import { downloadFile, post } from '@/core/request.js';
  import { useModal } from '@/components/Modal/index.js';
  import dayjs from 'dayjs';
  import { CheckPermission, Permission } from '@/utils/Menus.js';
  import toFormData from '@gefangshuai/frontend-utils/js/object/toFormData.js';
  import { getQuery } from '@/utils/common.js';
  import { DrawStatus } from '@/utils/const.js';

  const tableRef = ref(null);
  const data = reactive({
    query: {
      type: 'all',
      status: 'all',
      mobile: undefined,
      keyword: undefined,
      drawStatus: 'all',
      markCode: undefined,
      prizeName: undefined,
    },
  });
  const handleSearch = () => {
    tableRef.value.search(getQuery(data.query));
  };

  const handleSync = () => {
    useModal().open({
      component: () => import('./SyncModal.vue'),
      modal: {
        title: '同步中奖记录',
        width: 500,
      },
      props: {
        callback: () => {
          handleSearch();
        },
      },
    });
  };

  /**
   * 推送尊享礼遇
   * @param record
   * @param push 推送
   * @param information 留资
   */
  const handlePush = (record, push, information) => {
    useConfirm()
      .confirm(
        '确认要将当前中奖记录推送至尊享礼遇吗？注意：此操作不可逆，谨慎操做'
      )
      .then(() => {
        post(
          `/api/admin/prize/logs/${record.prizeLog.id}/push`,
          toFormData({
            push,
            information,
          })
        ).then(() => {
          handleSearch();
        });
      });
  };
  /**
   * 领奖补录
   * @param row
   */
  const handleAdditionContactInfo = row => {
    useModal().open({
      component: () => import('./ContactInfoModal.vue'),
      modal: {
        title: '领奖信息补录',
      },
      props: {
        record: row,
        callback: () => {
          handleSearch();
        },
      },
    });
  };
  /**
   * 编辑信息
   * @param row
   */
  const handleEditContactInfo = row => {
    useModal().open({
      component: () => import('./EditContactInfoModal.vue'),
      modal: {
        title: '编辑信息',
      },
      props: {
        record: row,
        callback: () => {
          handleSearch();
        },
      },
    });
  };

  const handleExport = () => {
    downloadFile({
      url: '/api/admin/prize/logs/export',
      config: {
        params: getQuery(data.query),
      },
      fileName: `抽奖记录-${dayjs().format('YYYY-MM-DD_HH-MM')}.xlsx`,
    });
  };
</script>
<template>
  <table-container url="/api/admin/prize/logs" ref="tableRef" :page-size="20">
    <template v-slot:headRight>
      <text-block>
        <ks-search @search="handleSearch">
          <el-date-picker
            style="width: 240px; height: 36px"
            type="daterange"
            v-model="data.query.dateRange"
            value-format="YYYY-MM-DD"
            format="YYYY-MM-DD"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            class="mar-right-xs"
          ></el-date-picker>
          <el-select
            style="width: 130px"
            class="mar-right-xs"
            v-model="data.query.type"
          >
            <el-option value="all" label="全部奖品类型"></el-option>
            <el-option value="Physical" label="实物奖品"></el-option>
            <el-option value="Virtual" label="虚拟奖品"></el-option>
          </el-select>
          <el-select
            style="width: 130px"
            class="mar-right-xs"
            v-model="data.query.drawStatus"
          >
            <el-option value="all" label="全部中奖状态"></el-option>
            <el-option
              v-for="item in Object.values(DrawStatus)"
              :value="item.id"
              :label="item.title"
            ></el-option>
          </el-select>
          <el-select
            style="width: 130px"
            class="mar-right-xs"
            v-model="data.query.status"
          >
            <el-option value="all" label="全部领奖状态"></el-option>
            <el-option value="Pending" label="待领奖"></el-option>
            <el-option value="Redeemed" label="已领奖"></el-option>
            <el-option value="Expired" label="已过期"></el-option>
          </el-select>
          <el-input
            style="width: 150px"
            class="mar-right-xs"
            placeholder="搜索关键词或手机号"
            v-model="data.query.keyword"
          ></el-input>
        </ks-search>
        <el-button-group>
          <el-button
            class="margin-left"
            @click="handleSync"
            v-if="CheckPermission(Permission.SyncPrizeLog)"
          >
            同步中奖
          </el-button>
          <el-button
            @click="handleExport"
            v-if="CheckPermission(Permission.PrizeLogExport)"
          >
            导出
          </el-button>
        </el-button-group>
      </text-block>
    </template>
    <el-table-column
      fixed="left"
      width="130px"
      label="手机号"
      prop="prizeLog.mobile"
    ></el-table-column>
    <el-table-column fixed="left" width="220px" label="奖品名称">
      <template v-slot="{ row }">
        <el-tooltip placement="top" :content="row.prizeLog?.id">
          {{ row.prizeLog?.prize?.name || row.prizeLog?.prizeName }}
        </el-tooltip>
      </template>
    </el-table-column>

    <el-table-column label="抽奖结果" prop="drawStatus" width="120px">
      <template v-slot="{ row }">
        <el-tag v-if="row.drawStatus === DrawStatus.Failed.id" type="info">
          抽奖失败
        </el-tag>
        <el-tag
          v-else-if="row.drawStatus === DrawStatus.NotWin.id"
          type="warning"
        >
          未中奖
        </el-tag>
        <el-tag v-else-if="row.drawStatus === DrawStatus.Won.id" type="success">
          已中奖
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column
      label="领奖状态"
      width="100px"
      prop="prizeLog.status"
      align="center"
    >
      <template v-slot="{ row }">
        <el-tag type="success" v-if="row.prizeLog.status === 'Redeemed'">
          已领奖
        </el-tag>
        <el-tag type="danger" v-else-if="row.prizeLog.status === 'Expired'">
          已过期
        </el-tag>
        <el-tag v-else-if="row.prizeLog.status === 'Pending'">待领奖</el-tag>
        <span v-else>-</span>
      </template>
    </el-table-column>
    <el-table-column
      label="领奖人"
      width="150px"
      prop="prizeLog.contact"
    ></el-table-column>
    <el-table-column
      label="领奖人手机号"
      width="120px"
      prop="prizeLog.contactMobile"
    ></el-table-column>
    <el-table-column
      label="省/直辖市"
      width="120px"
      prop="prizeLog.province"
    ></el-table-column>
    <el-table-column
      label="地级市/市辖区"
      width="120px"
      prop="prizeLog.city"
    ></el-table-column>
    <el-table-column
      label="区/县"
      width="120px"
      prop="prizeLog.county"
    ></el-table-column>
    <el-table-column
      show-overflow-tooltip
      label="详细地址"
      width="200px"
      prop="prizeLog.contactAddress"
    ></el-table-column>
    <el-table-column
      label="身份证号"
      width="120px"
      prop="prizeLog.contactIdNo"
    ></el-table-column>
    <el-table-column
      label="红包发放状态"
      width="150px"
      prop="prizeLog.deliveryStatus"
      align="center"
    >
      <template v-slot="{ row }">
        <el-tag type="warning" v-if="row.prizeLog.deliveryStatus === 1">
          待发放
        </el-tag>
        <el-tag type="warning" v-else-if="row.prizeLog.deliveryStatus === 2">
          创建发放任务失败
        </el-tag>
        <el-tag type="warning" v-else-if="row.prizeLog.deliveryStatus === 3">
          回调失败
        </el-tag>
        <el-tag type="warning" v-else-if="row.prizeLog.deliveryStatus === 4">
          发放失败
        </el-tag>
        <el-tag type="success" v-else-if="row.prizeLog.deliveryStatus === 5">
          发放成功
        </el-tag>
        <span v-else-if="!row.prizeLog.deliveryStatus">-</span>
        <el-tag v-else>未知状态：{{ row.prizeLog.deliveryStatus }}</el-tag>
      </template>
    </el-table-column>
    <el-table-column
      label="红包失败原因"
      width="200px"
      prop="prizeLog.errorReason"
    ></el-table-column>

    <el-table-column label="领奖时间" width="180px" align="center">
      <template v-slot="{ row }">
        {{ row.prizeLog.contactData }}
      </template>
    </el-table-column>
    <el-table-column label="领奖过期时间" width="180px" align="center">
      <template v-slot="{ row }">
        {{ row.prizeLog.expiryDate }}
      </template>
    </el-table-column>


    <el-table-column
      fixed="right"
      label="抽奖时间"
      width="160px"
      align="center"
      prop="prizeLog.createdDate"
    ></el-table-column>
    <el-table-column
      label="操作人"
      width="130px"
      align="center"
      prop="prizeLog.createdBy"
    ></el-table-column>
    <s-table-column-boolean
      prop="isSync"
      align="center"
      label="来自同步"
    ></s-table-column-boolean>
    <el-table-column
      prop="prizeLog.syncTime"
      label="同步时间"
      width="160px"
    ></el-table-column>



    <el-table-column label="活动ID" prop="prizeLog.actId" width="80px" />
    <el-table-column
      label="活动名称"
      prop="prizeLog.activityName"
      width="120px"
    />

    <el-table-column
      label="outId"
      width="200px"
      prop="prizeLog.id"
    ></el-table-column>
    <el-table-column
      label="presentId"
      width="200px"
      prop="prizeLog.presentId"
    ></el-table-column>
    <el-table-column
      label="微信UnionId"
      width="280px"
      prop="wxUnionId"
    ></el-table-column>
    <el-table-column
      label="微信OpenId"
      width="280px"
      prop="wxOpenId"
    ></el-table-column>
    <el-table-column
      label="抽奖码"
      width="350px"
      prop="prizeLog.markCode"
    ></el-table-column>
    <s-table-column-json
      min-width="300px"
      label="接口返回结果"
      prop="result"
    ></s-table-column-json>

    <s-table-column-json
      min-width="300px"
      show-overflow-tooltip
      label="尊享礼遇推送返回结果"
      prop="prizeLog.contactResult"
    ></s-table-column-json>

    <el-table-column
      label="操作"
      width="90px"
      align="center"
      fixed="right"
      v-if="CheckPermission(Permission.PushZunXiang)"
    >
      <template v-slot="{ row }">
        <text-block style="justify-content: center">
          <template
            v-if="
              !!row.prizeLog?.prize?.presentId &&
              row.prizeLog?.prize?.type === 'Physical'
            "
          >
            <el-dropdown trigger="click">
              <el-link type="primary">操作</el-link>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="handleEditContactInfo(row)">
                    编辑信息
                  </el-dropdown-item>
                  <el-dropdown-item @click="handleAdditionContactInfo(row)">
                    领奖补录
                  </el-dropdown-item>
                  <el-dropdown-item
                    divided
                    @click="handlePush(row, true, true)"
                  >
                    推送至尊享礼遇
                  </el-dropdown-item>
                  <el-dropdown-item @click="handlePush(row, false, true)">
                    留资至尊享礼遇
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
          <span v-else>-</span>
        </text-block>
      </template>
    </el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
