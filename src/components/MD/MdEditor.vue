<script setup lang="ts">
  import Vditor from 'vditor';
  import 'vditor/dist/index.css';
  import { onMounted, reactive, ref } from 'vue';

  const props = defineProps({
    mdContent: String,
  });
  const editorRef = ref(null);
  const data = reactive({
    editor: undefined,
  });
  onMounted(() => {
    data.editor = new Vditor(editorRef.value, {
      mode: 'ir',
      cache: {
        enable: false,
      },
      toolbar: [
        'headings',
        'bold',
        'italic',
        'strike',
        '|',
        'list',
        'ordered-list',
        'table',
        'line',
        '|',
        'link',
        'code',
        'quote',
        '|',
        'outdent',
        'indent',
        'fullscreen',
      ],
      toolbarConfig: {
        pin: true,
      },
      after: () => {
        data.editor.setValue(props.mdContent);
      },
    });
  });

  const getMdContent = () => {
    return data.editor.getValue();
  };
  defineExpose({
    getMdContent,
  });
</script>

<template>
  <div ref="editorRef" class="markdown-body" style="height: 400px"></div>
</template>

<style lang="less">
  .markdown-body.vditor {
    box-shadow: var(--el-box-shadow-lighter);
    border: none;

    .vditor-toolbar {
      background: #fff;
      border-bottom: 1px solid var(--el-border-color);
      padding: 6px 0;
      .vditor-toolbar__item {
        margin-right: 12px;
      }
    }
    .vditor-reset {
      color: var(--el-text-color);
      font-size: 16px;
      pre {
        code {
          font-size: 14px;
          background: none;
        }

        &.vditor-ir__marker--pre.vditor-ir__marker {
          background: none;
          code {
            background: rgba(0, 0, 0, 0.04);
            border: 1px solid var(--el-border-color);
            border-radius: 4px;
            margin-bottom: 10px;
            padding: 20px;
          }
        }
      }
    }
  }
</style>
