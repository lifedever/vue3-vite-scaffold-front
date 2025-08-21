<script setup lang="ts">
  import _assign from 'lodash/merge';
  import emitter from '@/utils/browser/emitter';
  import { ref, reactive, onMounted, onBeforeUnmount, watch, type ComponentPublicInstance } from 'vue';
  import { useRoute } from 'vue-router';
  import { ModalView } from './types';

  const comRef = ref<ComponentPublicInstance | null>(null);
  const visible = ref<boolean>(false);
  const route = useRoute();
  
  interface State {
    view: Partial<ModalView<any>>;
  }
  
  const state = reactive<State>({
    view: {
      modal: undefined,
      component: undefined,
      props: undefined,
      ok: undefined,
      cancel: undefined,
      footer: false,
    },
  });

  const init = (): void => {
    state.view = {
      modal: {
        width: '500px',
      },
      footer: false,
      component: undefined,
      props: undefined,
      ok: undefined,
      cancel: undefined,
    };
  };

  const openModal = (view: ModalView<any>): void => {
    init();
    state.view = _assign({}, state.view, view);
    visible.value = view.visible !== false;
  };

  const updateModal = (viewOpt: Partial<ModalView<any>>): void => {
    visible.value = viewOpt.visible !== false;
    state.view = _assign({}, state.view, viewOpt);
  };

  const closeModal = (): void => {
    visible.value = false;
  };

  const handleOk = async (): Promise<void> => {
    if (state.view.ok) {
      try {
        await state.view.ok(comRef.value ?? undefined);
      } catch (error) {
        console.error('Modal ok handler error:', error);
      }
    }
  };

  const handleCancel = async (): Promise<void> => {
    if (state.view.cancel) {
      try {
        await state.view.cancel();
      } catch (error) {
        console.error('Modal cancel handler error:', error);
      }
    }
    closeModal();
  };

  const handleClose = (): void => {
    handleCancel();
  };

  onMounted(() => {
    emitter.on('bus_openModal', openModal as (event: unknown) => void);
    emitter.on('bus_updateModal', updateModal as (event: unknown) => void);
    emitter.on('bus_closeModal', closeModal as (event: unknown) => void);
  });

  onBeforeUnmount(() => {
    emitter.off('bus_openModal', openModal as (event: unknown) => void);
    emitter.off('bus_updateModal', updateModal as (event: unknown) => void);
    emitter.off('bus_closeModal', closeModal as (event: unknown) => void);
  });

  // 路由变化时关闭模态框
  watch(
    () => route.name,
    () => {
      closeModal();
    }
  );
</script>

<template>
  <teleport to="body">
    <el-dialog
      append-to-body
      class="ks-modal"
      v-model="visible"
      v-bind="state.view.modal"
      destroy-on-close
      @close="handleClose"
    >
      <component
        v-if="state.view.component"
        ref="comRef"
        :is="state.view.component"
        v-bind="state.view.props || {}"
      />

      <template #footer v-if="state.view.footer">
        <div class="dialog-footer">
          <el-button @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="handleOk">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </teleport>
</template>

<style lang="less"></style>
