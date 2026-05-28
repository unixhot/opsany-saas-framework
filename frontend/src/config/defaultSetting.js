const isDev = import.meta.env.DEV
const code = 'cmp'
const serviceAddress = 'https://192.168.0.111/' // 后端服务地址

export default {
	code, // 项目Code
	title: 'Opsany', // 项目名称
	isDev,
	isProd: !isDev,
	baseUrl: isDev ? `${serviceAddress}t/${code}/api/${code}/v0_1/` : window.API_ROOT + `api/${code}/v0_1/`,
	baseUrlOfImg: isDev ? serviceAddress : window.location.origin + '/',
	otherAppUrl: window.API_ROOT.replace('/' + code, ''),
	rootAppUrl: window.API_ROOT.split('/')[0]
}
