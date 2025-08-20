import { defineStore } from 'pinia';
import { userApi } from '@/api/userApi.js';
import { Role } from '@/utils/Menus.js';

const useUserStore = defineStore('user', {
  state: () => ({
    user: undefined,
  }),
  getters: {
    userGet: state => state.user,
    isAdminGet: state => state.user?.systemUser?.role === Role.Admin.value,
    roleGet: state => state.user?.systemUser?.role
  },
  actions: {
    loadCurrentUser() {
      return new Promise((resolve, reject) => {
        userApi
          .getCurrentUser()
          .then(user => {
            this.user = user;
            resolve(user);
          })
          .catch(reject);
      });
    },
  },
});

export { useUserStore };
