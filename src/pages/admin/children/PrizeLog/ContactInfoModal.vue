<script setup>
  import KsForm from '@/components/Form/KsForm.vue';
  import { onMounted, reactive } from 'vue';
  import KsFormItemInput from '@/components/Form/KsFormItemInput.vue';
  import KsFormItemRadio from '@/components/Form/KsFormItemRadio.vue';
  import { assignProps } from '@/utils/common.js';

  const props = defineProps({
    record: Object,
    callback: Function,
  });

  const data = reactive({
    form: {
      contact: undefined,
      province: undefined,
      city: undefined,
      county: undefined,
      contactAddress: undefined,
      contactMobile: undefined,
      contactIdNo: undefined,
      push: false,
    },
  });

  onMounted(() => {
    assignProps(props.record.prizeLog, data.form)
  })
</script>

<template>
  <ks-form
    :model="data.form"
    @success="callback"
    :form-data="false"
    :url="`/api/admin/prize/logs/${record.prizeLog.id}/contact`"
  >
    <el-form-item label="中奖人">
      {{ record.prizeLog.mobile }}
    </el-form-item>
    <el-form-item label="奖品名称">
      {{ record.prizeLog.prize.name }}
    </el-form-item>
    <ks-form-item-input
      required
      v-model="data.form.contact"
      prop="contact"
      label="联系人姓名"
    ></ks-form-item-input>
    <ks-form-item-input
      required
      mobile
      v-model="data.form.contactMobile"
      prop="contactMobile"
      label="联系人手机号"
    ></ks-form-item-input>
    <template v-if="['一等奖', '二等奖', '三等奖'].indexOf(record.prizeLog.prize.prizeLevelName) > -1 ">
      <ks-form-item-input
        required
        v-model="data.form.contactIdNo"
        prop="contactIdNo"
        label="联系人身份证号"
      ></ks-form-item-input>
    </template>
    <ks-form-item-input
      v-model="data.form.province"
      prop="province"
      label="省/直辖市"
    ></ks-form-item-input>
    <ks-form-item-input
      v-model="data.form.city"
      prop="city"
      label="地级市/市辖区"
    ></ks-form-item-input>
    <ks-form-item-input
      v-model="data.form.county"
      prop="county"
      label="区/县"
    ></ks-form-item-input>
    <ks-form-item-input
      v-model="data.form.contactAddress"
      prop="contactAddress"
      label="详细地址"
    ></ks-form-item-input>
    <ks-form-item-radio
      v-model="data.form.push"
      prop="push"
      :radios="[
        { value: true, title: '推送' },
        { value: false, title: '不推送' },
      ]"
      label="推送尊享礼遇"
    />
  </ks-form>
</template>

<style scoped lang="less"></style>
