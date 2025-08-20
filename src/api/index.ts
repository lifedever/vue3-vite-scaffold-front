import { get, post } from '@/core/request';
import type { ApiResponse, PaginationData } from '@/types/global';

// 用户相关API
export const userApi = {
  // 获取当前用户信息
  getCurrentUser: (): Promise<any> => {
    return get('/api/user/current');
  },
  
  // 用户登录
  login: (data: { username: string; password: string }): Promise<any> => {
    return post('/api/user/login', data);
  },
  
  // 用户登出
  logout: (): Promise<any> => {
    return post('/api/user/logout');
  },
};

// 示例API - 可以根据实际需求修改
export const exampleApi = {
  // 获取列表数据
  getList: (params?: any): Promise<PaginationData> => {
    return get('/api/example/list', { params });
  },
  
  // 获取详情
  getDetail: (id: string | number): Promise<any> => {
    return get(`/api/example/${id}`);
  },
  
  // 创建
  create: (data: any): Promise<any> => {
    return post('/api/example', data);
  },
  
  // 更新
  update: (id: string | number, data: any): Promise<any> => {
    return post(`/api/example/${id}`, data);
  },
  
  // 删除
  delete: (id: string | number): Promise<any> => {
    return post(`/api/example/${id}/delete`);
  },
};
