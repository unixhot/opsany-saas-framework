<template>
	<a-layout class="tw-relative" id="components-layout" :style="{ '--primary-color': token.colorPrimary }" ref="layout">
		<a-layout-header
			class="tw-w-full tw-fixed tw-top-0 tw-left-0 tw-z-10 tw-flex tw-justify-between tw-p-0 tw-text-white header"
			:style="{ background: token.colorPrimary }">
			<div class="tw-flex">
				<div
					class="logo tw-flex tw-items-center tw-justify-center tw-cursor-pointer"
					@click="clickLogo"
					:style="{
						background: token.colorPrimary,
						width: collapsed ? '80px' : '200px',
					}">
					<img :src="require('@/assets/logo.png')" alt="" />
					<span v-if="!collapsed" class="tw-truncate tw-inline-block">{{ config.title }}</span>
				</div>
			</div>
			<div class="tw-flex tw-justify-between" :style="{ width: `calc(100% - ${collapsed ? '80px' : '200px'} )` }">
				<div class="tw-flex">
					<div class="tw-cursor-pointer tw-text-white tw-text-center tw-my-0 trigger_box" @click="() => (collapsed = !collapsed)">
						<menu-unfold-outlined v-if="collapsed" class="trigger" />
						<menu-fold-outlined v-else class="trigger" />
					</div>
					<div>
						<NavMenu></NavMenu>
					</div>
				</div>

				<RightContent></RightContent>
			</div>
		</a-layout-header>
		<a-layout class="content-layout" ref="customLayout">
			<a-layout-sider
				v-model:collapsed="collapsed"
				:trigger="null"
				collapsible
				theme="light"
				style="margin-top: 50px; height: calc(100vh - 50px)"
				class="tw-overflow-auto tw-fixed tw-left-0 tw-top-0 tw-bg-white">
				<a-menu v-model:selectedKeys="selectedKeys" mode="inline" @click="clickMenu">
					<template v-for="item in menuList">
						<div
							class="tw-h-[38px] tw-leading-[38px] tw-px-4 tw-truncate"
							:style="{ color: token.colorText, textAlign: collapsed ? 'center' : '' }"
							v-if="item.meta.isRouteView">
							{{ collapsed ? item.meta.title.slice(0, 2) : item.meta.title }}
						</div>
						<a-menu-item v-else :key="item.name">
							<component slot="icon" :is="item.meta.icon"></component>
							<span>{{ item.meta.title }}</span>
						</a-menu-item>
					</template>
				</a-menu>
			</a-layout-sider>
			<a-layout :style="{ marginLeft: collapsed ? '80px' : '200px' }" class="content-layout-right">
				<a-layout-content :style="{ padding: '14px' }">
					<router-view />
				</a-layout-content>
				<GlobalFooter></GlobalFooter>
			</a-layout>
		</a-layout>
	</a-layout>
</template>
<script setup>
import { theme } from "ant-design-vue";
import config from "@/config/defaultSetting";
import NavMenu from "@/components/RightContent/NavMenu";
import RightContent from "@/components/RightContent/RightContent";
import GlobalFooter from "@/components/GlobalFooter";

const app = useAppStore();
const { addRouters } = storeToRefs(app);
const menuList = addRouters.value.find(item => item.path === "/").children.filter(item => !item.hidden);
const { token } = theme.useToken();
const selectedKeys = ref([menuList[0]?.name]);
const collapsed = ref(false);
const router = useRouter();
const route = useRoute();
const customLayout = ref(null);
let lastWidth = window.innerWidth;

const clickMenu = ({ item, key }) => {
	selectedKeys.value = [key];
	router.push({ name: key });
};
const clickLogo = () => {
	window.location.href = window.API_ROOT;
};
const checkWindowSize = () => {
	const currentWidth = window.innerWidth; // 获取当前窗口宽度
	// 如果当前宽度小于900且上一次宽度大于等于900
	if (currentWidth < 900 && lastWidth >= 900) {
		// 只在阈值有变化时才触发
		if (!collapsed.value) {
			collapsed.value = true;
		}
	}
	// 如果当前宽度大于等于900且上一次宽度小于900
	else if (currentWidth >= 900 && lastWidth < 900) {
		// 只在阈值有变化时才触发
		if (collapsed.value) {
			collapsed.value = false;
		}
	}
	lastWidth = currentWidth; // 更新lastWidth为当前宽度
};

watch(
	() => router.currentRoute.value,
	() => {
		document.title = config.title + " - " + route.meta.title;
		selectedKeys.value = [router.currentRoute.value.name];
	},
	{ immediate: true }
);
onMounted(() => {
	window.addEventListener("resize", checkWindowSize);
});
onUnmounted(() => {
	window.removeEventListener("resize", checkWindowSize);
});
</script>

<style lang="less" scoped>
@primary-color: v-bind("token.colorPrimary");

#components-layout {
	background: transparent;
	.header {
		line-height: 50px;
		height: 50px;

		.trigger_box {
			width: 68px;
			&:hover {
				background-color: rgba(0, 0, 0, 0.025);
			}

			.trigger {
				font-size: 20px;
				cursor: pointer;
				transition: color 0.3s;
				color: #ffffff;
				transform: translateY(3px);
			}
		}

		.logo {
			height: 50px;
			text-align: center;
			line-height: 50px;
			color: #ffffff;
			font-weight: bold;
			box-shadow: 1px 0 1px rgba(0, 0, 0, 0.025);
			img {
				display: inline-block;
				width: 32px;
				height: 32px;
			}
			span {
				margin-left: 12px;
				font-size: 20px;
			}
		}
	}

	.content-layout {
		margin-top: 50px;
		min-height: calc(100vh - 50px);
		background-color: #f0f2f5;

		&-right {
			height: min-content;
			background-color: #f0f2f5;
			transition: margin-left 0.2s;
		}
	}
}

:deep(.ant-menu-title-content) {
	transition: none;
}
</style>
