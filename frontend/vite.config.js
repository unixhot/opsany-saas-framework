import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'url';
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'//自动引入
import Components from 'unplugin-vue-components/vite';
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'; //引入antd组件
import requireTransform from 'vite-plugin-require-transform';// 
import commonjs from '@rollup/plugin-commonjs';//引入commojs 允许打包CommonJS模块时进行转换 主要为第三方库使用
import viteCompression from 'vite-plugin-compression'//gzip压缩

const dependencies = require('./package.json').dependencies;
const isProd = process.env.NODE_ENV === 'production'
const assetsDir = 'static'
// https://vitejs.dev/config/
export default defineConfig({
	base: isProd ? './' : '/',
	plugins: [
		commonjs(),
		vue(),
		viteCompression({
			verbose: true, // 默认即可
			disable: false, //开启压缩(不禁用)，默认即可
			deleteOriginFile: false, //删除源文件      
			algorithm: 'gzip', //压缩算法
			ext: '.gz', //文件类型  
			threshold: 10240 // 对大于 10kb 的文件进行压缩
		}),
		AutoImport({
			include: [
				/\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
				/\.vue$/,
				/\.vue\?vue/, // .vue
				/\.md$/, // .md
			],
			imports: ['vue', 'vue-router', 'pinia', { '@/store': ['useAppStore', 'useUserStore'] }],
			eslintrc: {
				enabled: true,
				filepath: './.eslintrc-auto-import.json',
				globalsPropValue: true,
			},
		}),
		Components({
			resolvers: [
				AntDesignVueResolver({
					importStyle: false, // css in js
					// resolveIcons: true, //自动引入antd图标
				}),
			],
		}),
		requireTransform({
			fileRegex: /.js$|.vue$/
		}),

	],
	server: {
		open: true,
	},
	esbuild: {
		drop: ['console', 'debugger'], // 删除所有的console 和 debugger
	},
	build: {
		assetsDir,
		reportCompressedSize: false, // 设置为false将禁用构建的压缩大小报告。可以稍微提高构建速度
		rollupOptions: {
			treeshake: true, // 开启 Tree Shaking，消除未使用的代码，减小最终的包大小
			output: {
				// 根据不同的js库 拆分包，减少index.js包体积
				manualChunks(id) {
					if (id.includes('node_modules')) {
						// 指定需要拆分的第三方库或模块
						const dependenciesKeys = Object.keys(dependencies);
						const match = dependenciesKeys.find((item) => {
							return id.includes(item);
						});
						return match
					}
				},
				entryFileNames: assetsDir + `/js/[name].[hash].js`, // 打包入口文件
				chunkFileNames: assetsDir + `/js/[name].[hash].js`, // 打包分包文件 
				//静态资源输出目录
				assetFileNames(assetsInfo) {
					if (assetsInfo.name.endsWith('.css')) {
						return assetsDir + `/css/[name].[hash].css`
					}
					const imgExts = ['png', 'jpe?g', 'gif', 'svg', 'webp', 'ico', 'bmp']; // 图片文件
					const ext = assetsInfo.name.split('.').pop(); // 获取文件后缀
					if (imgExts.includes(ext)) {
						return assetsDir + `/img/[name].[hash].[ext]`;
					}
					return assetsDir + `/assets/[name].[hash].[ext]`; // 其他资源文件
				}
			},
			commonjsOptions: {
				requireReturnsDefault: 'namespace', // 要求ES模块返回其名称空
			}
		},
	},
	resolve: {
		extensions: ['.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
		},
	},
	css: {
		postcss: './postcss.config.js',
	},
	optimizeDeps: {
		include: ['@ant-design/icons-vue', 'ant-design-vue', '@wangeditor/editor-for-vue', 'vue-i18n', 'vue-router', 'pinia'],
	},

})
