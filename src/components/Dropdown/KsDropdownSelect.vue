<script setup lang="ts">
  import { ArrowDown } from '@element-plus/icons-vue';
  import TextBlock from '@/components/Other/TextBlock.vue';
  import { onMounted, reactive } from 'vue';

  const props = defineProps({
    options: Array,
    modelValue: String,
  });

  const data = reactive({
    value: '',
    currentOption: undefined,
  });

  const emitter = defineEmits(['select']);
  const handleClick = opt => {
    data.currentOption = opt;
    emitter('select', opt);
  };
  onMounted(() => {
    data.currentOption = props.options.find(o => o.value === props.modelValue);
  });
</script>

<template>
  <el-dropdown trigger="click">
    <template v-slot:default>
      <el-link :underline="`never`">
        <text-block>
          <span class="mar-right-xs">
            {{ data.currentOption?.label || '未指定' }}
          </span>
          <el-icon :size="12">
            <ArrowDown />
          </el-icon>
        </text-block>
      </el-link>
    </template>
    <template v-slot:dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="handleClick(opt)" v-for="opt in options">
          {{ opt.label }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style scoped lang="less"></style>
