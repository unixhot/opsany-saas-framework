import { getMenuList } from '@/api/menu'
import { BasicLayout, BlankLayout } from '@/layouts'
import { detailRouterMap } from '@/router/router.js'
import Router from './index'
import { cloneDeep } from 'lodash'
import { HomeOutlined } from '@ant-design/icons-vue'

//component为页面组件，icon为菜单图标
const componentSettings = {

	// 基础页面 layout 必须引入
	BasicLayout: {
		component: () => BasicLayout,
		icon: undefined,
	},
	BlankLayout: {
		component: () => BlankLayout,
		icon: undefined,
	},

	//"home"为菜单code，也就是在统一权限中配置的菜单标识
	'home': {
		component: () => import( /* webpackChunkName: "home" */ '@/views/home/home'),
		icon: HomeOutlined,
	},
	// ...你的其他页面
}


// 前端未找到页面路由（固定不用改）
export const notFoundRouter = {
	name: 'notFoundRouter',
	path: '/:catchAll(.*)',
	redirect: '/404',
	hidden: true
}

// 根级菜单
const rootRouter = {
	path: '/',
	name: "index",
	component: 'BasicLayout',
	meta: {
		title: '我买云',
	},
	redirect: '/',
	children: []
}

/**
 * 动态生成菜单
 * @param token
 * @returns {Promise<Router>}
 */
const cleaning = (data, auth) => {
	if (data.children?.length) {
		data.children.map(item => {
			cleaning(item, auth)
		})
	} else {
		if (data.auth?.length) {
			data.auth.map(btn => {
				auth[btn.button_code] = true
			})
		}
	}
}

let authObj = {}
export const generatorDynamicRouter = (token) => {
	return new Promise((resolve, reject) => {
		getMenuList().then(res => {
			// store.setMenuList(res.data?.children || [])
			const asyncData = cloneDeep(res.data)
			if (asyncData && asyncData.licence_status) {
				Router.push({ path: "error", query: { state: asyncData.licence_status } })
			}
			if (asyncData && (JSON.stringify(asyncData) == '{}' || JSON.stringify(asyncData) == '[]')) {
				Router.push({ path: '403' })
			}

			const menuNav = []
			const resRouter = asyncData && asyncData.children || [];
			if (asyncData && asyncData.children) {
				cleaning(asyncData, authObj)
			}
			// store.GenerateBtnAuth(authObj)
			rootRouter.children = expendMenu(resRouter)
			rootRouter.component = BasicLayout
			menuNav.push(...[rootRouter,])
			setDetailRouter(menuNav)

			const obj = {
				routers: menuNav,
				menuList: res.data?.children || [],
				auth: authObj
			}
			return resolve(obj)
		}).catch(err => {
			console.log(err);
			reject(err)
		})
	})
}

/**
 * 将详情等页面加入到路由里
 *
 * @param routers
 * @returns {*}
 */
export const setDetailRouter = (routers) => {
	for (let item of routers) {
		if (item.path === '/' && item.name === 'index') {
			item.children = item.children && item.children.concat(detailRouterMap) || []
		}
	}
}


/**
 * 格式化树形结构数据 当菜单不折叠时候的路由表
 * 
 * @param {Array} router 后端返回的路由表
 */
const expendMenu = (router) => {
	const routeMap = [];
	const mapRouter = (router) => {
		router.forEach(item => {
			const { menu_address, menu_code, menu_name } = item
			const isRouteView = item.menu_code && item.menu_code.indexOf("RouteView") != -1; //是否为父级菜单
			const currentRouter = {
				path: menu_address,
				name: menu_code,
				component: componentSettings[menu_code]?.component,
				meta: {
					title: menu_name,
					icon: isRouteView ? undefined : componentSettings[menu_code]?.icon || undefined,
					target: menu_code == 'link' ? '_blank' : null
				}
			}
			if (item.menu_code && item.menu_code.indexOf("RouteView") != -1) {
				currentRouter.name = undefined
				currentRouter.meta.isRouteView = true
			}

			routeMap.push(currentRouter)
			if (item.children && item.children.length) {
				mapRouter(item.children)
				item.children = []
			}
		})
	}
	mapRouter(router)
	return routeMap
}