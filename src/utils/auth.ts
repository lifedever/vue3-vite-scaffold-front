import { ref, computed } from 'vue';
import { setAuthInfo, getAuthInfo, microAppParamsManager } from './microAppParams';

// 用户信息接口
export interface UserInfo {
  id: string;
  username: string;
  name: string;
  email?: string;
  avatar?: string;
  roles?: string[];
  permissions?: string[];
}

// 认证状态
const isAuthenticated = ref(false);
const currentUser = ref<UserInfo | null>(null);
const authToken = ref<string>('');

// 初始化认证状态
const initAuth = () => {
  const authInfo = getAuthInfo();
  if (authInfo.token) {
    authToken.value = authInfo.token;
    currentUser.value = authInfo.userInfo as UserInfo;
    isAuthenticated.value = true;
  }
};

// 模拟登录
export const login = async (username: string, password: string): Promise<boolean> => {
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 模拟登录成功
    if (username && password) {
      const mockToken = `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const mockUser: UserInfo = {
        id: '1',
        username,
        name: username === 'admin' ? '系统管理员' : '普通用户',
        email: `${username}@example.com`,
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        roles: username === 'admin' ? ['admin'] : ['user'],
        permissions: username === 'admin' ? ['admin', 'menu:dashboard', 'menu:system', 'menu:user'] : ['menu:dashboard']
      };

      // 设置认证信息
      authToken.value = mockToken;
      currentUser.value = mockUser;
      isAuthenticated.value = true;

      // 保存到参数管理器
      setAuthInfo(mockToken, mockUser.id, mockUser);

      // 设置其他全局参数
      microAppParamsManager.setGlobalParams({
        theme: 'light',
        lang: 'zh-CN',
        timestamp: Date.now()
      });

      return true;
    }
    
    return false;
  } catch (error) {
    console.error('登录失败:', error);
    return false;
  }
};

// 退出登录
export const logout = () => {
  authToken.value = '';
  currentUser.value = null;
  isAuthenticated.value = false;
  
  // 清除参数
  microAppParamsManager.clearParams();
  
  // 清除localStorage中的其他数据
  localStorage.removeItem('microAppState');
};

// 刷新Token
export const refreshToken = async (): Promise<boolean> => {
  try {
    // 模拟刷新Token
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (authToken.value) {
      const newToken = `refresh_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      authToken.value = newToken;
      
      // 更新参数管理器中的Token
      if (currentUser.value) {
        setAuthInfo(newToken, currentUser.value.id, currentUser.value);
      }
      
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('刷新Token失败:', error);
    return false;
  }
};

// 检查权限
export const hasPermission = (permission: string): boolean => {
  if (!currentUser.value) return false;
  return currentUser.value.permissions?.includes(permission) || 
         currentUser.value.permissions?.includes('admin') || false;
};

// 检查角色
export const hasRole = (role: string): boolean => {
  if (!currentUser.value) return false;
  return currentUser.value.roles?.includes(role) || false;
};

// 获取用户权限列表
export const getUserPermissions = (): string[] => {
  return currentUser.value?.permissions || [];
};

// 获取用户角色列表
export const getUserRoles = (): string[] => {
  return currentUser.value?.roles || [];
};

// 导出响应式状态
export const useAuth = () => {
  // 初始化
  if (!isAuthenticated.value) {
    initAuth();
  }

  return {
    isAuthenticated: computed(() => isAuthenticated.value),
    currentUser: computed(() => currentUser.value),
    authToken: computed(() => authToken.value),
    login,
    logout,
    refreshToken,
    hasPermission,
    hasRole,
    getUserPermissions,
    getUserRoles
  };
};

// 自动初始化
initAuth();

export default {
  useAuth,
  login,
  logout,
  refreshToken,
  hasPermission,
  hasRole,
  getUserPermissions,
  getUserRoles
};
