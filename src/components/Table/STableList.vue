<template>
  <div class="table-list" v-loading="data.defaultConfig.loading">
    <el-table
      :style="{ height: height + 'px' }"
      ref="tableRef"
      v-bind="tableConfig"
      :expand-row-keys="expandRowKeys"
      @sort-change="handleSortChange"
      :class="!!$slots.headAction ? 'table-has-action' : 'table-no-action'"
    >
      <el-table-column
        reserve-selection
        v-if="selection"
        width="60px"
        type="selection"
        fixed="left"
      />
      <el-table-column
        fixed="left"
        prop="id"
        v-if="tableConfig.showIndex"
        align="center"
        type="index"
        label="序号"
        width="80px"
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
    <el-pagination
      v-if="tableConfig.pagination"
      class="table-pagination"
      background
      :total="tableConfig.pagination?.total || 0"
      layout="prev, pager, next, jumper, total"
      v-bind="tableConfig.pagination"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup lang="ts">
  import { get } from '@/core/request';
  import _isArray from 'lodash/isArray';
  import { useRoute } from 'vue-router';
  import clearObj from '@gefangshuai/frontend-utils/js/object/clearObj.js';
  import { computed, onMounted, reactive, ref, watch } from 'vue';

  const props = defineProps({
    config: Object,
    url: String,
    hideHead: Boolean,
    selection: Boolean,
    query: Object,
    dataSource: Array,
    height: Number,
    autoLoad: {
      type: Boolean,
      default: true,
    },
    pageSize: {
      type: Number,
      default: 10,
    },
  });

  const tableRef = ref(null);

  const data = reactive({
    currentPage: 0,
    query: undefined,
    defaultConfig: {
      stripe: true,
      size: 'large',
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

  const emitter = defineEmits(['change', 'sortChange']);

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
    if (page) {
      params.page = page;
    }

    if (data.query) {
      params = Object.assign({}, params, clearObj(data.query));
    }

    get(url, {
      params,
    })
      .then(result => {
        if (_isArray(result)) {
          // 非分页
          data.defaultConfig.data = result;
        } else {
          // 分页
          data.defaultConfig.data = result.content;
          data.defaultConfig.pagination = {
            total: result.totalElements,
            pageSize: result.size,
            currentPage: result.number + 1,
          };
        }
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
  const search = (query, page = 0) => {
    console.log('query', query);
    data.query = query;
    loadDataByUrl(props.url, page);
  };

  const getSelectionRows = () => {
    return tableRef.value.getSelectionRows();
  };

  const handleSortChange = e => {
    emitter('sortChange', e);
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

  defineExpose({ reload, search, getSelectionRows });
</script>

<style scoped lang="less">
  .table-pagination {
    margin-top: 20px;
    margin-left: 0;
  }

  .table-has-action {
    height: calc(100% - 56px);
  }

  .table-no-action {
    height: 100%;
  }
</style>
