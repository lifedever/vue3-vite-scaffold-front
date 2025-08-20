<script setup lang="ts">
  import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
  import { useMarked } from '@/utils/markdown.js';

  const props = defineProps({
    disabled: Boolean,
  });

  const domRef = ref(null);
  const popoverRef = ref(null);

  const visible = ref(false);
  const text = ref(null);
  const data = reactive({
    popperOptions: {},
  });

  const handleSelected = e => {
    const content = window.getSelection().toString();
    const domRect = domRef.value.getBoundingClientRect();
    const popoverRect = popoverRef.value.getBoundingClientRect();

    if (content) {
      data.popperOptions = {
        modifiers: [
          {
            name: 'offset',
            options: {
              offset: [
                -domRect.width + 45 + e.offsetX,
                -e.target.offsetTop + 15,
              ],
            },
          },
        ],
      };
      text.value = content;
      visible.value = true;
    } else {
      text.value = '';
      visible.value = false;
    }
  };

  const getContent = computed(() => {
    if (text.value) {
      return useMarked().parse(text.value);
    } else {
      return '';
    }
  });

  /**
   * 绑定选择
   * @param e
   */
  const bindSelection = e => {
    domRef.value.addEventListener('mouseup', handleSelected);
  };
  /**
   * 取消绑定
   */
  const unbindSelection = e => {
    if (domRef.value) {
      domRef.value.removeEventListener('mouseup', handleSelected);
    }
  };

  onMounted(() => {
    bindSelection();
  });

  onBeforeUnmount(() => {
    unbindSelection();
  });
</script>

<template>
  <div ref="domRef" class="text-selection-action">
    <slot></slot>
    <el-popover
      :disabled="disabled"
      placement="top-end"
      teleported
      :virtual-ref="domRef"
      :visible="visible"
      :popper-options="data.popperOptions"
      virtual-triggering
      :show-arrow="false"
      :width="300"
    >
      <div ref="popoverRef">
        <div v-html="getContent" v-if="visible"></div>
      </div>
    </el-popover>
  </div>
</template>

<style scoped lang="less">
  .text-selection-action {
    position: relative;
  }
</style>
