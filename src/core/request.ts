import { http } from './http';
import { useMessage } from '@/utils/browser/ui';
import { ElLoading } from 'element-plus';
import router from '@/router/index';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';

const unifiedCatch = (err: any) => {
  console.warn(err);
  if (err.status === 401 && err.code === 'UNAUTHORIZED') {
    location.href = '/login';
  } else if (
    err.status === 502 ||
    err.response?.status === 502 ||
    err.status === 503 ||
    err.response?.status === 503 ||
    err.status === 500 ||
    err.response?.status === 500 ||
    err.status === 504 ||
    err.response?.status === 504
  ) {
    // 服务器错误（500, 502, 503, 504），跳转到专门的错误页面
    // 避免在已经在错误页面时重复跳转造成死循环
    if (router.currentRoute.value.path !== '/server-error') {
      const errorCode = err.status || err.response?.status || '502';
      const returnUrl = encodeURIComponent(router.currentRoute.value.fullPath);
      router.push(`/server-error?code=${errorCode}&returnUrl=${returnUrl}`);
    }
  } else if (err.response?.data?.status === 403) {
    useMessage().warning('权限不足，禁止访问！');
  } else if (err.status) {
    useMessage().warning(err.data || err.message || err.code);
  } else {
    useMessage().warning('系统错误');
  }
};

const get = <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> => {
  return new Promise((resolve, reject) => {
    config = config || {};
    http
      .get(url, config)
      .then(res => {
        resolve(res.data);
      })
      .catch(err => {
        unifiedCatch(err);
        reject(err);
      });
  });
};
const del = <T = any>(
  url: string,
  config: AxiosRequestConfig = {},
  loading = true
): Promise<T> => {
  return new Promise((resolve, reject) => {
    if (loading) useMessage().loading('删除中...');
    http
      .delete(url, config)
      .then(res => {
        resolve(res.data);
      })
      .catch(err => {
        unifiedCatch(err);
        reject(err);
      })
      .finally(() => {
        useMessage().destroyLoading();
      });
  });
};

const post = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> => {
  return new Promise((resolve, reject) => {
    http
      .post(url, data, config)
      .then(res => {
        resolve(res.data);
      })
      .catch(err => {
        unifiedCatch(err);
        reject(err);
      });
  });
};

const postForm = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> => {
  return new Promise((resolve, reject) => {
    http
      .postForm(url, data, config)
      .then(res => {
        resolve(res.data);
      })
      .catch(err => {
        unifiedCatch(err);
        reject(err);
      });
  });
};
interface DownloadFileParams {
  url: string;
  config?: AxiosRequestConfig;
  fileName: string;
}

/**
 * 文件下载
 * @param url 请求路径
 * @param config 请求配置
 * @param fileName 下载文件名称
 */
const downloadFile = ({ url, config, fileName }: DownloadFileParams): void => {
  console.log('fileName', fileName);
  const loading = ElLoading.service({
    lock: true,
    text: '处理中，请稍后...',
    // background: 'rgba(0, 0, 0, 0.7)',
  });
  http
    .get(url, Object.assign({}, config, { responseType: 'blob' }))
    .then(res => {
      loading.close();
      const url = window.URL.createObjectURL(new Blob([res]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName); //or any other extension
      document.body.appendChild(link);
      link.click();
    })
    .catch(err => {
      useMessage().error('下载失败！');
      loading.close();
    });
};
interface DownloadFilePostParams {
  url: string;
  data?: any;
  fileName: string;
}

/**
 * 文件下载
 * @param url 请求路径
 * @param data 请求数据
 * @param fileName 下载文件名称
 */
const downloadFilePost = ({
  url,
  data,
  fileName,
}: DownloadFilePostParams): void => {
  const loading = ElLoading.service({
    lock: true,
    text: '处理中，请稍后...',
    // background: 'rgba(0, 0, 0, 0.7)',
  });
  http
    .post(url, data, { responseType: 'blob' })
    .then(res => {
      loading.close();
      const url = window.URL.createObjectURL(new Blob([res]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName); //or any other extension
      document.body.appendChild(link);
      link.click();
    })
    .catch(err => {
      useMessage().error('下载失败！');
      loading.close();
    });
};

/**
 * 文件下载
 * @param url 请求路径
 * @param data 请求数据
 * @param fileName 下载文件名称
 */
const downloadFilePostForm = ({
  url,
  data,
  fileName,
}: DownloadFilePostParams): void => {
  const loading = ElLoading.service({
    lock: true,
    text: '处理中，请稍后...',
    // background: 'rgba(0, 0, 0, 0.7)',
  });
  http
    .post(url, data, { responseType: 'blob' })
    .then(res => {
      console.log('downloadFilePostForm res:', res);
      loading.close();
      const url = window.URL.createObjectURL(new Blob([res]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName); //or any other extension
      document.body.appendChild(link);
      link.click();
    })
    .catch(err => {
      console.log('downloadFilePostForm err:', err);
      useMessage().error('下载失败！');
      loading.close();
    });
};

export {
  get,
  post,
  del,
  postForm,
  downloadFile,
  downloadFilePost,
  downloadFilePostForm,
};
