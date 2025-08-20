import { get } from '@/core/request.js';

const userApi = {
  getCurrentUser() {
    return get(`/api/admin/system/users/current`);
  },
};
export { userApi };
