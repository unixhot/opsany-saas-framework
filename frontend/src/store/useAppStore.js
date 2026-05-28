import { defineStore } from 'pinia'
import { ref } from 'vue'
import { generatorDynamicRouter } from '@/router/generator-routers'
import { constantRouterMap } from '@/router/router';
import pinia from '@/store/pinia'

const appStore = defineStore('app', () => {
	const asyncMenuList = ref([])
	const btnAuth = ref({})
	const addRouters = shallowRef([])
	const routers = ref(constantRouterMap)

	const setMenuList = (list) => {
		asyncMenuList.value = list
	}
	const GenerateBtnAuth = (auth) => {
		btnAuth.value = auth
	}
	const GenerateRoutes = () => {
		return new Promise(resolve => {
			generatorDynamicRouter().then(obj => {
				addRouters.value = obj.routers
				routers.value = constantRouterMap.concat(obj.routers)
				setMenuList(obj.menuList)
				GenerateBtnAuth(obj.auth)
				return resolve()
			}).catch(err => {
				console.log(err);
			})
		})
	}

	return {
		//state
		asyncMenuList,
		btnAuth,
		addRouters,
		routers,

		//actions
		setMenuList,
		GenerateBtnAuth,
		GenerateRoutes
	}
})

export function useAppStore() {
	return appStore(pinia)
}