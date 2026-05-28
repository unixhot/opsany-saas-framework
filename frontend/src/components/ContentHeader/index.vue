<template>
	<a-card class="card" :bodyStyle="{ padding: '16px' }" :bordered="false">
		<div>
			<span class="title">{{ mainTitle }}</span>
			<span class="breadcrumb">
				<a-breadcrumb-item separator=">" @click="clickParentRoute" :style="{ cursor: parentRouteName && 'pointer' }">{{
					parentTitleShow
				}}</a-breadcrumb-item>
				<a-breadcrumb-item separator>{{ mainTitle }}</a-breadcrumb-item>
			</span>
			<span class="docs">
				<slot name="docs"></slot>
			</span>
		</div>
		<div class="card_right">
			<slot name="right"></slot>
		</div>
	</a-card>
</template>

<script setup>
import { color } from "@/hooks/useTheme";

const props = defineProps({
	parentTitle: {
		type: String,
		default: "",
	},
});

const appStore = useAppStore();
const route = useRoute();
const router = useRouter();
const mainTitle = ref("");
const asyncMenuList = appStore.asyncMenuList;
const parentRouteName = ref(undefined);

const expandMenu = () => {
	const arr = [];
	const expand = (list = asyncMenuList) => {
		list.forEach(item => {
			arr.push(item);
			if (item.children?.length) {
				expand(item.children);
			}
		});
	};
	expand();
	return arr;
};
const clickParentRoute = () => {
	parentRouteName.value && router.push({ name: parentRouteName.value });
};
const parentTitleShow = computed(() => {
	if (props.parentTitle) return props.parentTitle;
	else {
		const meta = route.meta || {};
		mainTitle.value = (Object.keys(meta).length && meta.title) || "--";
		const RouterList = expandMenu();
		const asyncActiveRoute = RouterList.find(item => item.menu_code == route.name) || {};
		const parentRoute = RouterList.find(item => item.id == asyncActiveRoute.parent_id);
		//如果后端返回的数据中找不到父级路由
		//那么可能是详情页，详情页的父级路由name名称在meta中
		if (!parentRoute) {
			const childPageParentRoute = RouterList.find(item => item.menu_code == meta.parentRouteName) || {};
			parentRouteName.value = childPageParentRoute.menu_code;
			return childPageParentRoute.menu_name || "父级导航";
		}
		parentRouteName.value = undefined;
		return parentRoute.menu_name;
	}
});

defineExpose({
	mainTitle,
});
</script>
<style scoped lang="less">
.card {
	width: 100%;
	:deep(.ant-card-body) {
		align-items: center;
		display: flex;
		justify-content: space-between;
		align-items: center;
		&::before {
			content: none;
		}
		&::after {
			content: none;
		}
	}
	.title {
		font-size: 22px;
		font-weight: bold;
	}
	.breadcrumb {
		margin-left: 30px;
		li {
			display: inline;
			:deep(.ant-breadcrumb-separator) {
				margin: 0 8px;
			}
		}
	}
	.docs {
		display: inline-block;
		margin-left: 40px;
		color: v-bind("color");
	}
}
</style>
