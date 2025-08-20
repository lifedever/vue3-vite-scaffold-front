<script setup lang="ts">
  import MdRender from '@/components/MD/MdRender.vue';
  import beautify from 'js-beautify';

  const props = defineProps({
    record: Object,
  });
</script>

<template>
  <div>
    <el-form label-position="right" label-width="120px" label-suffix="：">
      <el-form-item label="请求地址">
        {{ record.url }}
      </el-form-item>
      <el-form-item label="请求方式">
        {{ record.method }}
      </el-form-item>
      <el-form-item label="请求Header">
        <div style="word-break: break-all; line-height: 1.5">
          <md-render
            style="width: 900px"
            :md-content="`\`\`\`\n${beautify(record.header, {
            indent_size: 2,
            space_in_empty_paren: true,
          })}\n\`\`\``"
          ></md-render>
        </div>
      </el-form-item>
      <el-form-item label="请求Body">
        <md-render
          style="width: 900px"
          :md-content="`\`\`\`\n${beautify(record.body, {
            indent_size: 2,
            space_in_empty_paren: true,
          })}\n\`\`\``"
        ></md-render>
      </el-form-item>
      <el-form-item label="返回值">
        <div v-if="record.result">
          <md-render
            style="width: 900px"
            :md-content="`\`\`\`\n${beautify(record.result, {
              indent_size: 2,
              space_in_empty_paren: true,
            })}\n\`\`\``"
          ></md-render>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<style scoped lang="less"></style>