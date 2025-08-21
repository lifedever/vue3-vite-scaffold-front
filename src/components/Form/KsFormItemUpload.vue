<template>
  <el-form-item :label="label" :prop="prop" :rules="rules">
    <ks-upload
      :multiple="multiple"
      :disabled="disabled"
      @success="updateValue"
      :accept="accept"
      @progress="handleProgress"
      @error="handleError"
      :class-name="className"
      :action="action"
      :tip="data.value && !disabled ? '' : ''"
    >
      <template v-if="uploadStyle === 'button'">
        <el-link type="primary" v-if="data.value">
          <div v-if="isImage(data.value)">
            <img
              style="width: 120px"
              :src="`/api/base/attachments/${data.value.id}`"
            />
            <el-link class="mar-left-lg" @click.stop.prevent="imageClick">
              预览
            </el-link>
          </div>
          <div v-else>
            {{ data.value.fileName }}
          </div>
        </el-link>
        <el-button
          :disabled="disabled"
          :loading="data.loading"
          v-else
          :icon="UploadFilled"
          plain
          type="primary"
        >
          {{ buttonText }}
        </el-button>
      </template>
      <div
        class="ks-upload-block"
        v-if="uploadStyle === 'block'"
        :style="blockStyle"
      >
        <template v-if="data.value">
          <img
            v-if="isImage(data.value)"
            @click="imageClick"
            style="max-width: 100%; max-height: 100%"
            :src="data.value"
          />
          <div class="text-left" v-else>{{ data.value.fileName }}</div>
        </template>
        <template v-else>
          <el-icon class="icon" v-if="showUploadIcon">
            <upload-filled />
          </el-icon>
          <div class="text">
            <template v-if="$slots.tipText">
              <slot name="tipText"></slot>
            </template>
            <template v-else>
              {{ tipText }}
            </template>
          </div>
        </template>
      </div>
    </ks-upload>
    <template v-if="$slots.helpText">
      <slot name="helpText"></slot>
    </template>
    <div v-else-if="helpText" class="help-text">{{ helpText }}</div>
  </el-form-item>
</template>

<script setup lang="ts">
  import { UploadFilled } from '@element-plus/icons-vue';
  import KsUpload from '@/components/Upload/KsUpload.vue';
  import { computed, reactive, toRaw, watch } from 'vue';
  import { viewImages } from '@/utils/browser/dom';

  const props = defineProps({
    label: {
      type: String,
      required: false,
    },
    action: String,
    prop: {
      type: String,
      required: false,
    },
    helpText: String,
    tipText: {
      type: String,
      default: '点击或拖拽文件到此上传',
    },
    buttonText: {
      type: String,
      default: '点击上传',
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    showUploadIcon: {
      type: Boolean,
      required: false,
      default: true,
    },
    multiple: {
      type: Boolean,
      required: false,
      default: false,
    },
    modelValue: [Object],
    required: Boolean,
    accept: {
      type: String,
      default: '*',
    },
    blockStyle: {
      type: Object,
    },
    /**
     * 上传的样式，按钮样式：button；块样式：block
     */
    uploadStyle: {
      type: String,
      default: 'button',
    },
    className: String,
  });

  const data = reactive({
    value: undefined,
    loading: false,
  });

  const rules = computed(() => [
    { required: props.required, message: `请输入${props.label}` },
  ]);

  const emitter = defineEmits(['update:modelValue', 'change']);

  const isImage = file => {
    let flag = false;
    ['png', 'jpg', 'jpeg', 'gif', 'bmp'].forEach(type => {
      if (file.fileName.toLowerCase().indexOf(type) > -1) {
        flag = true;
      }
    });
    return flag;
  };

  const handleProgress = res => {
    data.loading = true;
  };

  const handleError = () => {
    data.loading = false;
  };
  const updateValue = atta => {
    data.value = atta.data;
    data.loading = false;
    emitter('update:modelValue', data.value);
    emitter('change', toRaw(data.value));
  };

  const imageClick = () => {
    const url = data.value;
    viewImages([url]);
  };

  watch(
    () => props.modelValue,
    value => {
      data.value = value;
    },
    {
      immediate: true,
    }
  );
</script>

<style scoped lang="less">
  @import '../../assets/less/var';
  .ks-upload-block {
    width: 100%;
    border: 1px dashed var(--el-border-color);
    border-radius: 4px;
    transition: all 0.15s ease-in-out;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 12px;
    text-align: center;

    &:hover {
      border-color: var(--el-border-color);
    }

    .icon {
      font-size: 48px;
      color: var(--el-text-color-secondary);
      margin-bottom: 18px;
    }

    .text {
      font-size: 12px;
      line-height: 1.5;
      color: var(--el-text-color-secondary);
    }
  }
</style>
