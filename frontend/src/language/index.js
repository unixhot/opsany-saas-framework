import { createI18n } from 'vue-i18n';
import storage from "store2";

const zhCn = import.meta.glob('./zh-cn/*.js', { eager: true })
const enUs = import.meta.glob('./en-us/*.js', { eager: true })
const zhTw = import.meta.glob('./zh-tw/*.js', { eager: true })
const getLang = (file) => {
	const obj = {}
	for (let key in file) {
		obj[key.split('/')[key.split('/').length - 1].split('.')[0]] = file[key].default
	}
	return obj
}

const cookieList = document.cookie.split(';')
const obj = {}
let locale = 'zh-CN'
cookieList.map(item => {
	obj[item.split("=")[0].trim()] = item.split("=")[1]
})

if (obj.opsany_language == "english") {
	locale = 'en-US'
	storage.set('language', 'en-US')
} else if (obj.opsany_language == "chinese_traditional") {
	locale = 'zh-TW'
	storage.set('language', 'zh-TW')
} else {
	locale = 'zh-CN'
	storage.set('language', 'zh-CN')
}

const i18n = createI18n({
	legacy: false, // 让 setup 函数可以通过 t 访问
	globalInjection: true, // 让 template 可以像 vue2 那样使用 $t 来访问
	locale: locale,
	messages: {
		'zh-CN': getLang(zhCn),
		'en-US': getLang(enUs),
		'zh-TW': getLang(zhTw),
	},
});


export default i18n;
