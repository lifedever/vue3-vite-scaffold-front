import { defineStore } from 'pinia';
import type { MenuItem } from '@/config/micro/menu/types.ts';

interface MicroAppState {
  instance?: MenuItem;
}

/**
 * 微应用状态管理 Store
 */
export const useMicroAppStore = defineStore('microApp', {
  state: (): MicroAppState => ({
    instance: undefined,
  }),
  getters: {
    getCurrentMicroApp: state => state.instance
  },
  actions: {
    setCurrentInstance(instance: MenuItem) {
      this.instance = instance;
    },
    clearCurrentInstance() {
      this.instance = undefined;
    },
  },
});
