import axios from 'axios';
import config from '@/config/defaultSetting';
import { message, notification } from "ant-design-vue";

axios.defaults.withCredentials = true; //让ajax携带cookie
const loginOut = (c_url) => {
	const baseurl = window.API_ROOT.split('/')[0]
	window.location.href = baseurl + `/login/?c_url=${c_url}`
}

const request = axios.create({
	baseURL: config.baseUrl,
	// timeout: 5000, // Set a timeout value if needed
});

// 异常拦截处理器
const errorHandler = (error) => {
	if (error.response) {
		notification.error({
			message: '错误',
			description: error.response.statusText
		})
	}
	return Promise.reject(error)
}

// request interceptor
request.interceptors.request.use(config => {
	return config
}, errorHandler)

// response interceptor
request.interceptors.response.use((response) => {
	const showDialog = response.config.showDialog == undefined ? true : response.config.showDialog
	const { code, errcode, errors } = response.data;
	if (code == '200') {
		return response.data
	} else {
		if (errcode == '40100') {
			config.isProd && loginOut(errors);
		} else {
			showDialog && message.warning({
				content: response.data.message || response.data.errors || status_info
			})
			if (!showDialog) {
				return Promise.reject(response.data)
			}
		}
		return Promise.reject('expectations error')
	}
}, errorHandler)

window.addEventListener('unhandledrejection', function (event) {
	// 获取事件类型
	const eventType = event.constructor;
	// 检查是否为 PromiseRejectionEvent
	if (eventType === PromiseRejectionEvent) {
		// 阻止默认的Promise错误处理行为
		event.preventDefault();
		// 阻止错误继续传播到全局错误处理机制
		event.stopPropagation();
	}
});

export default request;
