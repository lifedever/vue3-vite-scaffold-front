import { get } from '@/core/request.js';

const appApi = {
  logout() {
    return get(`/api/admin/logout`)
  }
}

export {
  appApi
}
