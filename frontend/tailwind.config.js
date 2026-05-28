export default {
	prefix: 'tw-',
	content: [
		"./index.html",
		"./src/**/*.{vue,js,ts,jsx,tsx}",
	],
	theme: {
		extend: {},
	},
	// darkMode: false, // or 'media' or 'class'
	plugins: [
		require('@tailwindcss/typography'),
	],
	corePlugins: {
		preflight: false, //关闭tailwindcss的预设css
	},
	important: true
}

