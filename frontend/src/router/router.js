// 说明：路由配置文件

//基础路由
export const constantRouterMap = [
	{
		name: '404',
		path: '/404',
		component: () => import( /* webpackChunkName: "fail" */ '@/views/exception/404')
	},
	{
		name: '403',
		path: '/403',
		component: () => import( /* webpackChunkName: "fail" */ '@/views/exception/403')
	},
	{
		name: 'error',
		path: '/error',
		component: () => import( /* webpackChunkName: "fail" */ '@/views/exception/error')
	},

]


//不在菜单栏的路由 例：详情页路由
export const detailRouterMap = [

	//示例代码
	{
		path: "/test/detail",
		meta: { title: "myComponent", parentRouteName: 'home' },
		component: () => import( /* webpackChunkName: "info" */ '@/views/Detail'),
		name: "detail",
		hidden: true,
	},
]