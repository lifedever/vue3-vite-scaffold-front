<script setup>
  import KsForm from '@/components/Form/KsForm.vue';
  import { onMounted, reactive } from 'vue';
  import KsFormItemInput from '@/components/Form/KsFormItemInput.vue';
  import KsFormItemRadio from '@/components/Form/KsFormItemRadio.vue';
  import { assignProps } from '@/utils/common.js';

  const props = defineProps({
    callback: Function,
    record: Object,
  });

  const data = reactive({
    form: {
      id: undefined,
      name: undefined,
      url: undefined,
      count: 1000000000,
      general: false,
    },
  });

  onMounted(() => {
    if (props.record) {
      assignProps(props.record, data.form);
    }
  });
</script>

<template>
  <ks-form
    :form-data="false"
    :url="record ? `/api/admin/skus/${record.id}` : `/api/admin/skus`"
    :model="data.form"
    @success="callback"
  >
    <ks-form-item-input
      :disabled="!!record"
      required
      prop="id"
      label="商品编码"
      v-model="data.form.id"
    />
    <ks-form-item-input
      required
      prop="name"
      label="商品名称"
      v-model="data.form.name"
    />
    <ks-form-item-input
      required
      prop="url"
      label="跳转地址"
      v-model="data.form.url"
    />
    <ks-form-item-input
      required
      prop="count"
      label="商品数量"
      v-model="data.form.count"
    />
    <ks-form-item-radio
      required
      prop="general"
      label="是否通用"
      v-model="data.form.general"
      :radios="[
        { title: '是', value: true },
        { title: '否', value: false },
      ]"
    />
  </ks-form>
</template>

<style scoped lang="less"></style>
