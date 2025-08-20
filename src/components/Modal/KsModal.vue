<template>
  <teleport to="body">
    <el-dialog
      append-to-body
      class="ks-modal"
      v-model="visible"
      v-bind="state.view.modal"
      destroy-on-close
    >
      <component
        v-if="state.view.component"
        :is="state.view.component"
        v-bind="state.view.props"
      ></component>

      <template #footer v-if="state.view.footer">
        <div class="dialog-footer">
          <el-button @click="closeModal">取消</el-button>
          <el-button type="primary" @click="handleOk">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </teleport>
</template>

<script setup lang="ts">
  import _assign from 'lodash/merge';
  import emitter from '@/utils/emitter';
  import { ref, reactive, onMounted, onBeforeUnmount, watch } from 'vue';
  import { useRoute } from 'vue-router';

  interface ModalView {
    modal: Record<string, any>;
    component: any;
    props: any;
    ok: (comRef?: any) => void;
    cancel: () => void;
    footer?: boolean;
    visible?: boolean;
  }

  const comRef = ref(null);
  const visible = ref(false);
  const route = useRoute();
  const state = reactive({
    view: {
      modal: {},
      component: null,
      props: null,
      ok: () => {},
      cancel: () => {},
      footer: false,
    } as ModalView,
  });

  const init = () => {
    state.view = {
      modal: {
        width: '500px',
      },
      footer: false,
      component: null,
      props: null,
      ok: () => {},
      cancel: () => {},
    };
  };

  const openModal = (view: Partial<ModalView>) => {
    init();
    state.view = _assign({}, state.view, view);
    visible.value = view.visible || true;
  };
  const updateModal = (viewOpt: Partial<ModalView>) => {
    visible.value =
      viewOpt.visible === undefined || viewOpt.visible === null
        ? true
        : viewOpt.visible;
    state.view = _assign({}, state.view, viewOpt);
  };
  const closeModal = () => {
    visible.value = false;
  };
  const handleOk = () => {
    if (state.view.ok) {
      state.view.ok(comRef);
    }
  };

  onMounted(() => {
    emitter.on('bus_openModal', openModal as any);
    emitter.on('bus_updateModal', updateModal as any);
    emitter.on('bus_closeModal', closeModal);

    console.log('SModal Ready!', JSON.parse(JSON.stringify(emitter)));
  });
  onBeforeUnmount(() => {
    emitter.off('bus_openModal', openModal as any);
    emitter.off('bus_updateModal', updateModal as any);
    emitter.off('bus_closeModal', closeModal);
  });
  watch(
    () => route.name,
    () => {
      closeModal();
    }
  );
</script>

<style lang="less"></style>
