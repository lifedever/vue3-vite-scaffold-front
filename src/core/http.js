import axios from 'axios';


const http = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API || '',
  // 超时
  timeout: 600000,
});
http.interceptors.request.use(config => {
  return config;
});
http.interceptors.response.use(
  res => {
    const status = res.data.status || 200;
    if(status === 200) {
      return res.data;
    }else {
      return Promise.reject(res.data)
    }
  },
  error => {
    console.log('axios error', error);
    return Promise.reject(error);
  }
);
export { http };
