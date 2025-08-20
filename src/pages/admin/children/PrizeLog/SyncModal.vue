<script setup>
  import KsForm from '@/components/Form/KsForm.vue';
  import KsFormItemRadio from '@/components/Form/KsFormItemRadio.vue';
  import { reactive } from 'vue';
  import KsFormItemInput from '@/components/Form/KsFormItemInput.vue';

  const props = defineProps({
    callback: Function,
  });
  const data = reactive({
    form: {
      range: 'user',
      mobile: undefined,
    },
  });
</script>

<template>
  <ks-form
    :model="data.form"
    success-message="系统开始同步，请稍候手动刷新查看同步结果"
    :submit-btn-text="'确认同步'"
    url="/api/admin/prize/logs/sync"
    @success="callback"
  >
    <ks-form-item-radio
      prop="range"
      v-model="data.form.range"
      label="范围"
      :radios="[
        { title: '全部用户', value: 'all' },
        { title: '单个用户', value: 'user' },
      ]"
    ></ks-form-item-radio>
    <ks-form-item-input v-if="data.form.range === 'user'"
      v-model="data.form.mobile"
      prop="mobile"
      label="用户手机号"
    />
  </ks-form>
</template>

<style scoped lang="less"></style>
