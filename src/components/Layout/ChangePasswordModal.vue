<script setup lang="ts">
  import KsForm from '@/components/Form/KsForm.vue';
  import KsFormItemInput from '@/components/Form/KsFormItemInput.vue';
  import { reactive } from 'vue';

  const data = reactive({
    form: {
      password: undefined,
      newPassword: undefined,
      confirmPassword: undefined,
    },
  });
</script>

<template>
  <ks-form
    success-message="修改成功，下次登录生效"
    :model="data.form"
    submit-btn-text="提交修改"
    url="/api/admin/system/users/password"
  >
    <ks-form-item-input
      v-model="data.form.password"
      type="password"
      required
      prop="password"
      label="旧密码"
    ></ks-form-item-input>
    <ks-form-item-input
      v-model="data.form.newPassword"
      type="password"
      required
      prop="newPassword"
      label="新密码"
    ></ks-form-item-input>
    <ks-form-item-input
      v-model="data.form.confirmPassword"
      type="password"
      required
      prop="confirmPassword"
      placeholder="请确认新密码"
      label="确认新密码"
    ></ks-form-item-input>
  </ks-form>
</template>

<style scoped lang="less"></style>
