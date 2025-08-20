<script setup>
  import BaseContainer from '@/components/Container/BaseContainer/BaseContainer.vue';
  import { get } from '@/core/request.js';
  import { onMounted, reactive } from 'vue';
  import KsForm from '@/components/Form/KsForm.vue';
  import KsFormItemInput from '@/components/Form/KsFormItemInput.vue';
  import MdRender from '@/components/MD/MdRender.vue';
  import beautify from 'js-beautify';

  const data = reactive({
    config: undefined,
    form: {
      uri: undefined,
      params: undefined,
    },
    result: undefined
  });

  const loadConfig = () => {
    get(`/api/admin/ops/youzan/config`).then(res => {
      data.config = res;
    });
  };

  const handleSuccess = res => {
    data.result = res
  }

  onMounted(() => {
    loadConfig();
  });
</script>

<template>
  <base-container>
    <div style="max-width: 800px">
      <ks-form @success="handleSuccess" success-message="请求成功"
        :model="data.form"
        submit-btn-text="提交"
        url="/api/admin/ops/youzan/post"
      >
        <ks-form-item-input
          prop="uri"
          v-model="data.form.uri"
          label="请求地址"
        ></ks-form-item-input>
        <ks-form-item-input
          prop="params"
          v-model="data.form.params"
          type="textarea"
          label="请求参数"
        ></ks-form-item-input>
      </ks-form>
    </div>
      <el-divider>返回结果</el-divider>
      <div v-if="data.result">
        <md-render
          :md-content="`\`\`\`\n${beautify(
                data.result,
                {
                  indent_size: 2,
                  space_in_empty_paren: true,
                }
              )}\n\`\`\``"
        ></md-render>
      </div>
  </base-container>
</template>

<style scoped lang="less"></style>
