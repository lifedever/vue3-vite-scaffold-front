<script setup>
  import { useModal } from '@/components/Modal/index.js';
  import { ref } from 'vue';
  import TableContainer from '@/components/Container/TableContainer/TableContainer.vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { useConfirm } from '@/components/Confirm/index.js';
  import { post } from '@/core/request.js';
  import { useMessage } from '@/utils/ksMsg.js';
  import STableColumnBoolean from '@/components/Table/STableColumnBoolean.vue';
  import { Role } from '@/utils/Menus.js';

  const tableRef = ref(null);
  const handleEdit = record => {
    useModal().open({
      component: () => import('./UserFormModal.vue'),
      modal: {
        title: '编辑用户',
      },
      props: {
        record,
        callback: () => {
          tableRef.value.reload();
          useModal().close();
        },
      },
    });
  };

  const resetPassword = row => {
    useConfirm()
      .confirm('确定要重置当前用户密码吗？')
      .then(() => {
        post(`/api/admin/system/users/${row.id}/password/reset`).then(() => {
          useConfirm().info(
            '密码已重置为：123456，请联系用户登录并修改初始密码！'
          );
        });
      });
  };

  const handleDeleteUser = row => {
    useConfirm()
      .deleteConfirm()
      .then(() => {
        post(`/api/admin/system/users/${row.id}/delete`).then(() => {
          useMessage().success('用户已删除！');
          tableRef.value.reload();
        });
      });
  };

  const handleAddUser = record => {
    useModal().open({
      component: () => import('./UserFormModal.vue'),
      modal: {
        title: '添加用户',
      },
      props: {
        callback: () => {
          tableRef.value.reload();
          useModal().close();
        },
      },
    });
  };
</script>

<template>
  <table-container title="账号管理" url="/api/admin/system/users" ref="tableRef">
    <template v-slot:headRight>
      <el-button type="primary" @click="handleAddUser">添加用户</el-button>
    </template>
    <el-table-column
      prop="loginName"
      label="账号"
      min-width="100px"
    ></el-table-column>
    <el-table-column
      prop="nickName"
      label="姓名"
      min-width="150px"
    ></el-table-column>
    <el-table-column prop="admin" label="身份" min-width="150px" align="center">
      <template v-slot="{ row }">
        <el-tag :type="Role[row.role]?.type">
          {{Role[row.role]?.label}}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column
      prop="createdDate"
      label="创建时间"
      width="180px"
    ></el-table-column>
    <el-table-column
      prop="createdDate"
      label="操作"
      width="180px"
      align="center"
      fixed="right"
    >
      <template v-slot="{ row }">
        <text-block>
          <el-link type="primary" @click="handleEdit(row)">编辑</el-link>
          <el-divider direction="vertical"></el-divider>
          <el-link type="primary" @click="resetPassword(row)">重置密码</el-link>
          <el-divider direction="vertical"></el-divider>
          <el-link type="primary" @click="handleDeleteUser(row)">删除</el-link>
        </text-block>
      </template>
    </el-table-column>
  </table-container>
</template>

<style scoped lang="less"></style>
