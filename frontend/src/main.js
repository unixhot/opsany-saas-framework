import './style.css'
import 'ant-design-vue/dist/reset.css';

import { createApp } from 'vue'
import { ConfigProvider } from 'ant-design-vue';
import router from './router';
import '@/router/permission';
import pinia from '@/store/pinia'
import App from './App.vue'
import i18n from '@/language'
import ContentHeader from '@/components/ContentHeader'
import * as antIcons from '@ant-design/icons-vue'

const app = createApp(App);
Object.keys(antIcons).forEach(key => {
	app.component(key, antIcons[key])
})
app.config.productionTip = false;
app.component('ContentHeader',ContentHeader)
app.use(router).use(i18n ).use(ConfigProvider).use(pinia)

app.mount('#app')

