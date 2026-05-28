import router from './index'
import { useAppStore } from '@/store'
import { notFoundRouter } from '@/router/generator-routers'
import NProgress from 'nprogress' // progress bar
import '@/components/NProgress/nprogress.less' // progress bar custom style

NProgress.configure({ showSpinner: false }) // NProgress Configuration
const store = useAppStore()
router.beforeEach((to, from, next) => {
	NProgress.start()
	const routerList = router.getRoutes()
	const cacheTempComponent = routerList.find(item => item.name == 'cacheTemp')
	if (cacheTempComponent) router.removeRoute('cacheTemp')
	if (!store.addRouters.length) {
		store.GenerateRoutes().then(() => {
			// 动态添加可访问路由表
			router.addRoute(...store.addRouters)
			const redirect = decodeURIComponent(from.query.redirect || to.path)
			if (to.path === redirect && !cacheTempComponent) {
				// hack方法 确保addRoutes已完成 ,set the replace: true so the navigation will not leave a history record
				next({ ...to, replace: true })
			} else if (cacheTempComponent) {
				next({ path: to.path, replace: true })
			} else {
				next({ path: redirect })
			}

			// 404页面
			if (!routerList.find(item => item.name == 'notFoundRouter')) {
				router.addRoute(notFoundRouter)
			}

		}).catch(err => {
			next()
		})
	} else {
		next()
	}
})
router.afterEach(() => {
	NProgress.done() // finish progress bar
})