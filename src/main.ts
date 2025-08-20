import { createApp } from 'vue';
import App from './App.vue';
import store from './store';
import router from '@/router';
import directive from './directive';
import WujieVue from 'wujie-vue3';

// FontAwesome 组件
import FontAwesomeIcon from '@/components/FontAwesome/vue/FontAwesomeIcon.vue';

import '@gefangshuai/frontend-utils/less/index.less';
import 'element-plus/es/components/loading/style/css';
import 'element-plus/es/components/message/style/css';
import 'element-plus/es/components/message-box/style/css';
import 'element-plus/theme-chalk/display.css';
import '@/assets/iconfont/iconfont.css';
import 'github-markdown-css/github-markdown-light.css';
import 'highlight.js/styles/github.min.css';

import 'bootstrap/dist/css/bootstrap-grid.min.css';
import '@/assets/less/var.less';
import '@/assets/less/override.less';
import '@/assets/less/index.less';

// 初始化开发工具
import { initDevTools } from '@/utils/devTools';

const app = createApp(App);

// 注册FontAwesome组件
app.component('FontAwesomeIcon', FontAwesomeIcon);

app.use(store).use(router).use(directive).use(WujieVue).mount('#app');

// 初始化开发工具
initDevTools();
