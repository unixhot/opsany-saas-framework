import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getUserInfo } from '@/api/user'
import pinia from '@/store/pinia'
import config from '@/config/defaultSetting'

export const userStore = defineStore('user', () => {
	const userInfo = ref({})

	const setUserInfo = (info) => {
		userInfo.value = info
	}
	const getUserInfoAction = async () => {
		const res = await getUserInfo()
		res.data.icon_url = config.baseUrlOfImg + res.data.icon_url
		setUserInfo(res.data)
	}
	return {
		//state
		userInfo,

		//actions
		setUserInfo,
		getUserInfoAction
	}
})

export function useUserStore() {
	return userStore(pinia)
}