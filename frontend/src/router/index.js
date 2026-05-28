import { createRouter, createWebHashHistory } from 'vue-router';
import { constantRouterMap } from '@/router/router';
const router = createRouter({
	history: createWebHashHistory(),
	routes: constantRouterMap,
});

const { name } = router.currentRoute.value
if (!name) {
	router.addRoute({
		path: window.location.pathname,
		name: 'cacheTemp',
		component: () => import('@/views/exception/cacheTemp'),
	})
}
export default router
