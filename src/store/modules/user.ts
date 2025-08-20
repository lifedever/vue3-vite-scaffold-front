import { defineStore } from 'pinia';
import { userApi } from '@/api';

interface UserState {
  user: any;
  token: string | null;
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    user: null,
    token: localStorage.getItem('token'),
  }),

  getters: {
    userGet: (state) => state.user,
    isLoggedIn: (state) => !!state.token,
  },

  actions: {
    async login(credentials: { username: string; password: string }) {
      try {
        const response = await userApi.login(credentials);
        this.user = response.user;
        this.token = response.token;
        localStorage.setItem('token', response.token);
        return response;
      } catch (error) {
        throw error;
      }
    },

    async loadCurrentUser() {
      if (!this.token) {
        throw new Error('No token available');
      }

      try {
        const user = await userApi.getCurrentUser();
        this.user = user;
        return user;
      } catch (error) {
        this.logout();
        throw error;
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('token');
    },
  },
});
