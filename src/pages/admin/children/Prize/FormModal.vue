<script setup>
  import KsForm from '@/components/Form/KsForm.vue';
  import KsFormItemDatePicker from '@/components/Form/KsFormItemDatePicker.vue';
  import { onMounted, reactive } from 'vue';
  import KsFormItemInputNumber from '@/components/Form/KsFormItemInputNumber.vue';
  import { assignProps } from '@/utils/common.js';
  import KsFormItemSelect from '@/components/Form/KsFormItemSelect.vue';
  import { CardType, UserType } from '@/utils/const.js';
  import KsFormItemInput from '@/components/Form/KsFormItemInput.vue';
  import KsFormItemRadio from '@/components/Form/KsFormItemRadio.vue';

  const props = defineProps({
    record: Object,
    callback: Function,
  });

  const data = reactive({
    form: {
      name: undefined,
      code: undefined,
      detail: undefined,
      amount: undefined,
      price: undefined,
      redPacketAmount: undefined,
      sortNum: undefined,
      type: undefined,
      prizeLevelName: undefined,
      redemptionHours: undefined,
      presentId: undefined,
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
    :url="record ? `/api/admin/prizes/${record.id}` : `/api/admin/prizes`"
    :model="data.form"
    @success="callback"
  >
    <ks-form-item-input
      required
      v-model="data.form.name"
      prop="name"
      label="名称"
    />
    <ks-form-item-input
      required
      v-model="data.form.code"
      prop="code"
      label="编码"
    />
    <ks-form-item-input
      required
      v-model="data.form.prizeLevelName"
      prop="prizeLevelName"
      label="接口侧名称"
    />
    <ks-form-item-radio
      :radios="[
        { title: '实物奖品', value: 'Physical' },
        { title: '虚拟奖品', value: 'Virtual' },
      ]"
      required
      v-model="data.form.type"
      prop="type"
      label="类型"
    />
    <ks-form-item-input
      v-model="data.form.detail"
      required
      prop="detail"
      type="textarea"
      label="描述"
    />
    <ks-form-item-input-number
      required
      :step="1"
      v-model="data.form.amount"
      prop="amount"
      label="数量"
    ></ks-form-item-input-number>
    <ks-form-item-input-number
      v-if="data.form.type === 'Virtual'"
      required
      v-model="data.form.redPacketAmount"
      prop="redPacketAmount"
      label="红包金额"
    ></ks-form-item-input-number>
    <ks-form-item-input-number
      v-model="data.form.price"
      prop="price"
      label="奖品价值"
    ></ks-form-item-input-number>
    <ks-form-item-input-number
      required
      :step="1"
      v-model="data.form.redemptionHours"
      prop="redemptionHours"
      label="兑换有效时长（小时）"
    ></ks-form-item-input-number>
    <ks-form-item-input
      v-model="data.form.presentId"
      prop="presentId"
      label="中诚奖品ID"
    ></ks-form-item-input>
    <ks-form-item-input-number
      required
      :step="1"
      v-model="data.form.sortNum"
      prop="sortNum"
      label="排序号"
    ></ks-form-item-input-number>
  </ks-form>
</template>

<style scoped lang="less"></style>
