import { ref } from 'vue';
import  storage from "store2";

const OPSANY_THEME = 'opsany-theme';

export const colors = [
	{ name: '森林绿', color: '#0ba360', key: 'theme-default' },
	{ name: '极光绿', color: '#13c2c2', key: 'theme-green' },
	{ name: '火山', color: '#fa541c', key: 'theme-red' },
	{ name: '拂晓蓝', color: '#0052d9', key: 'theme-blue' },
	{ name: '科技蓝', color: '#01458E', key: 'theme-blue2' },
	{ name: '日暮', color: '#faad14', key: 'theme-yellow' },
	{ name: '酱紫', color: '#722ed1', key: 'theme-purple' },
];


export const load = () => {
	const colorKey = storage.get(OPSANY_THEME) || 'theme-default';
	const color = colors.find(item => item.key === colorKey)?.color;
	return color;
};

export const color = ref(load());


export const saveTheme = (colorKey) => {
	storage.set(OPSANY_THEME, colorKey);
	color.value = colors.find(item => item.key === colorKey)?.color;
};

