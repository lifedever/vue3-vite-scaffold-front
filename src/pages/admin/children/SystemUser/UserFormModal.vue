<script setup>
  import KsForm from '@/components/Form/KsForm.vue';
  import KsFormItemSelect from '@/components/Form/KsFormItemSelect.vue';
  import KsFormItem from '@/components/Form/KsFormItem.vue';
  import KsFormItemRadio from '@/components/Form/KsFormItemRadio.vue';
  import { onMounted, reactive } from 'vue';
  import { assignProps } from '@/utils/common.js';
  import KsFormItemInput from '@/components/Form/KsFormItemInput.vue';
  import { Role } from '@/utils/Menus.js';

  const props = defineProps({
    record: Object,
    callback: Function,
  });
  const data = reactive({
    holders: [],
    form: {
      holderId: undefined,
      role: undefined,
      disabled: false,
      password: '123456',
      loginName: undefined,
      nickName: undefined,
    },
  });


  onMounted(() => {
    if (props.record) {
      assignProps(props.record, data.form);
      data.form.disabled = data.form.disabled.toString();
      data.form.holderId = props.record.holder?.id;
    }
  });
</script>

<template>
  <ks-form
    :model="data.form"
    :url="
      props.record
        ? `/api/admin/system/users/${props.record.id}`
        : `/api/admin/system/users`
    "
    @success="callback"
  >
    <ks-form-item label="账号" v-if="props.record">
      {{ data.form.loginName }}
    </ks-form-item>
    <ks-form-item-input
      required
      prop="loginName"
      label="账号"
      v-else
      helpText="初始密码：123456"
      v-model="data.form.loginName"
    ></ks-form-item-input>
    <ks-form-item-input
      required
      prop="nickName"
      label="姓名"
      v-model="data.form.nickName"
    ></ks-form-item-input>
    <ks-form-item-select
      prop="admin"
      v-model="data.form.role"
      label="角色"
      :options="Object.values(Role)"
    ></ks-form-item-select>
    <ks-form-item-radio
      v-model="data.form.disabled"
      prop="disabled"
      label="用户状态"
      :radios="[
        { title: '已启用', value: 'false' },
        { title: '已禁用', value: 'true' },
      ]"
    ></ks-form-item-radio>
  </ks-form>
</template>

<style scoped lang="less"></style>
