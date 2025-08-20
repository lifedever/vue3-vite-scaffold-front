<template>
  <base-container
    :loading="tableConfig.loading"
    :hideHead="hideHead"
    :back="back"
    clazz="table-container"
  >
    <template v-if="title" v-slot:headTitle>
      <div style="font-size: 16px">{{ title }}</div>
    </template>
    <template v-slot:headTitle v-if="$slots.headTitle">
      <slot name="headTitle"></slot>
    </template>
    <template v-slot:headRight v-if="$slots.headRight">
      <slot name="headRight"></slot>
    </template>
    <template v-slot:headAction v-if="$slots.headAction">
      <slot name="headAction"></slot>
    </template>
    <el-table
      @sort-change="handleSortChange"
      :show-summary="showSummary"
      :summary-method="summaryMethod"
      sum-text="合计"
      ref="tableRef"
      v-bind="tableConfig"
      :class="[
        !!$slots.headAction ? 'table-has-action' : 'table-no-action',
        tableClass,
      ]"
    >
      <el-table-column
        reserve-selection
        v-if="selection"
        width="40px"
        type="selection"
        fixed="left"
        align="center"
      />
      <el-table-column
        show-overflow-tooltip
        fixed="left"
        prop="id"
        v-if="tableConfig.showIndex"
        align="center"
        type="index"
        label="#"
        width="60px"
      >
        <template v-slot="scope">
          <span v-if="tableConfig.pagination">
            {{
              scope.$index +
              1 +
              (tableConfig.pagination.currentPage - 1) *
                tableConfig.pagination.pageSize
            }}
          </span>
          <span v-else>{{ scope.$index + 1 }}</span>
        </template>
      </el-table-column>
      <slot></slot>
    </el-table>
    <template v-slot:footer v-if="tableConfig.pagination">
      <el-pagination
        class="table-pagination"
        background
        layout="prev, pager, next, jumper, total"
        v-bind="tableConfig.pagination"
        @current-change="handleCurrentChange"
      />
    </template>
  </base-container>
</template>

<script setup lang="ts">
  import BaseContainer from '@/components/Container/BaseContainer/BaseContainer.vue';
  import { get } from '@/core/request';
  import _isArray from 'lodash/isArray';
  import { useRoute, useRouter } from 'vue-router';
  import clearObj from '@gefangshuai/frontend-utils/js/object/clearObj.js';
  import { computed, onMounted, reactive, ref, watch } from 'vue';

  const props = defineProps({
    currentPage: Number,
    title: String,
    tableClass: String,
    config: Object,
    url: String,
    hideHead: Boolean,
    selection: Boolean,
    back: Boolean,
    query: Object,
    dataSource: Array,
    rowKey: {
      type: String,
      default: 'id',
    },
    autoLoad: {
      type: Boolean,
      default: true,
    },
    showSummary: {
      type: Boolean,
      default: false,
    },
    summaryMethod: {
      type: Function,
    },
    pageSize: {
      type: Number,
      default: 20,
    },
  });

  const tableRef = ref(null);

  const data = reactive({
    currentPage: 0,
    query: undefined,
    defaultConfig: {
      stripe: true,
      showIndex: true,
      emptyText: '暂无数据',
      data: [],
      rowKey: 'id',
    },
  });

  const tableConfig = computed(() =>
    Object.assign({}, data.defaultConfig, props.config)
  );

  const expandRowKeys = computed(() => {
    return tableConfig.value.data.map(o => o.id);
  });

  const route = useRoute();
  const router = useRouter();

  const emitter = defineEmits([
    'change',
    'update:currentPage',
    'load',
    'sort-change',
  ]);

  const handleSortChange = e => {
    emitter('sort-change', e);
  };

  const handleCurrentChange = page => {
    emitter('change', page);
    reload(page - 1);
  };

  /**
   * @param url
   * @param page 从0开始
   * @param query 查询
   */
  const loadDataByUrl = (url, page) => {
    data.defaultConfig.loading = true;
    let params = {
      keyword: route.query.keyword,
      pageSize: props.pageSize,
    };
    if (page || page === 0) {
      params.page = page;
    }

    if (data.query) {
      params = Object.assign({}, params, clearObj(data.query));
    }

    get(url, {
      params,
    })
      .then(result => {
        tableRef.value.setScrollTop(0);
        if (_isArray(result)) {
          // 非分页
          data.defaultConfig.data = result;
        } else {
          // 分页
          data.defaultConfig.data = result.content;
          data.defaultConfig.pagination = {
            total: result.page.totalElements,
            pageSize: result.page.size,
            currentPage: result.page.number + 1,
          };
          emitter('update:currentPage', result.page.number + 1);
        }
        emitter('load', result);
      })
      .finally(() => {
        data.defaultConfig.loading = false;
      });
  };

  /**
   * 加载数据
   * @param page 从0开始
   */
  const reload = page => {
    if (props.dataSource) {
      data.defaultConfig.data = props.dataSource;
    }
    if (props.url) {
      loadDataByUrl(props.url, page);
    }
  };
  const search = (query, page) => {
    console.log('query', query);
    data.query = query;
    loadDataByUrl(props.url, page);
  };

  const getSelectionRows = () => {
    return tableRef.value.getSelectionRows();
  };

  const loadingStart = () => {
    data.defaultConfig.loading = true;
  };
  const loadingEnd = () => {
    data.defaultConfig.loading = false;
  };
  watch(
    () => (props.config ? props.config.pagination : undefined),
    value => {
      if (value) {
      }
    },
    { immediate: true }
  );

  watch(
    () => props.url,
    url => {
      reload();
    }
  );
  watch(
    () => props.dataSource,
    url => {
      reload();
    }
  );
  watch(
    () => props.query,
    () => {
      data.query = Object.assign({}, {}, props.query);
      reload();
    },
    {
      deep: true,
    }
  );

  onMounted(() => {
    if (props.autoLoad) {
      data.query = props.query;
      reload();
    }
  });

  defineExpose({ reload, search, getSelectionRows, loadingStart, loadingEnd });
</script>

<style lang="less">
  .base-container-card.table-container {
    > .el-card__body {
      padding: 10px 10px 0px 10px;
      border-bottom: none;
    }

    padding: 15px 0;

    .base-container-card-footer {
      height: 36px;
      padding-top: 15px;
      padding-left: 10px;
    }

    .el-table__inner-wrapper:before {
      content: ' ';
      height: 0;
    }
  }

  .table-pagination {
    margin-top: 0px;
    margin-left: 0;
  }

  .table-has-action {
    height: calc(100% - 56px);
  }

  .table-no-action {
    height: 100%;
  }
</style>
