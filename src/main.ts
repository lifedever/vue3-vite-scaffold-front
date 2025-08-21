import { createApp } from 'vue';
import App from './App.vue';
import store from './store';
import router from '@/router';
import directive from './directive';

import '@gefangshuai/frontend-utils/less/index.less';
import 'element-plus/es/components/loading/style/css';
import 'element-plus/es/components/message/style/css';
import 'element-plus/es/components/message-box/style/css';
import 'element-plus/theme-chalk/display.css';

import '@/assets/less/var.less';
import '@/assets/less/override.less';
import '@/assets/less/index.less';

// 初始化开发工具
import { initDevTools } from '@/utils/dev/tools';

const app = createApp(App);

app.use(store).use(router).use(directive).mount('#app');

// 初始化开发工具
initDevTools();
