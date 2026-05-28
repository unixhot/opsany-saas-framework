<template>
	<a-config-provider
		:theme="{
			token: themeToken,
			components: componentTheme,
		}"
		:locale="local">
		<a-watermark v-bind="waterMarkSetting">
			<a-app class="tw-h-full">
				<router-view />
			</a-app>
		</a-watermark>
	</a-config-provider>
</template>

<script setup>
import { color, saveTheme } from "@/hooks/useTheme";
import { useRgb } from "@/utils/util.js";
import { storeToRefs } from "pinia";
import storage from "store2";
import zhCN from "ant-design-vue/es/locale/zh_CN";
import enUS from "ant-design-vue/es/locale/en_US";
import zhTW from "ant-design-vue/es/locale/zh_TW";
import { watchEffect } from "vue";

const local = ref(zhCN);
const lang = storage.get("language");
if (lang === "zh-CN") {
	local.value = zhCN;
} else if (lang === "en-US") {
	local.value = enUS;
} else if (lang === "zh-TW") {
	local.value = zhTW;
} else {
	local.value = zhCN;
}
const userStore = useUserStore();
const { userInfo } = storeToRefs(userStore);
const rgbColor = ref('');
const themeToken = ref({
	colorPrimary: color,
	borderRadius: 2,
	colorText: "rgba(0, 0, 0, 0.7)",
});
const colorFillAlter = ref(color.value);
const controlItemBgActive = ref(color.value);
const colorItemBgHover = ref(color.value); // Menu hover color
const componentTheme = ref({
	// Table样式
	// 暂时不支持直接设置token
	// see https://github.com/vueComponent/ant-design-vue/blob/main/components/table/style/index.ts
	Table: {
		colorFillAlter: colorFillAlter,
		controlItemBgActive: controlItemBgActive,
	},
	// Menu样式
	// 只有Menu支持直接设置Token
	// see https://github.com/vueComponent/ant-design-vue/blob/main/components/menu/style/index.ts
	Menu: {
		colorItemBgSelected: colorFillAlter,
		colorItemBgHover: colorItemBgHover,
		colorItemBgActive: colorItemBgHover,
	},
});
const waterMarkSetting = ref({
	content: undefined,
	rotate: 20,
	gap: [60, 80],
	font: { color: "rgba(0,0,0,0.06)" },
	zIndex: 0,
});

const transfromRgb = (color, opacity) => {
	return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${opacity})`;
};

watch(userInfo, newVal => {
	if (newVal.watermark_enable) {
		waterMarkSetting.value.content = newVal.watermark_content;
	}
	saveTheme(newVal.theme);
});
watchEffect(() => {
	rgbColor.value = useRgb(color.value);
	colorFillAlter.value = transfromRgb(rgbColor.value, 0.1);
	controlItemBgActive.value = transfromRgb(rgbColor.value, 0.05);
	colorItemBgHover.value = transfromRgb(rgbColor.value, 0.4);
});
</script>

<style lang="less">
@primary-color: v-bind("color"); //此样式无法透传弹窗类型组件 如Modal等

#app {
	height: 100%;
	position: relative;
}

.ant-pro-sider {
	z-index: 20;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
	transition-duration: 0.5s;
	transition-property: height, opacity, transform;
	transition-timing-function: cubic-bezier(0.55, 0, 0.1, 1);
	overflow: hidden;
}

.slide-left-enter,
.slide-right-leave-active {
	opacity: 0;
	transform: translate(2em, 0);
}

.slide-left-leave-active,
.slide-right-enter {
	opacity: 0;
	transform: translate(-2em, 0);
}

.zoom-enter-active,
.zoom-leave-active {
	animation-duration: 0.3s;
	animation-fill-mode: both;
	animation-name: zoomIn;
}

.zoom-leave-active {
	animation-direction: reverse;
}

@keyframes zoomIn {
	from {
		opacity: 0;
		transform: scale3d(0.95, 0.95, 0.95);
	}

	100% {
		opacity: 1;
	}
}

@keyframes zoomOut {
	0% {
		opacity: 1;
	}

	to {
		opacity: 0;
		transform: scale3d(0.95, 0.95, 0.95);
	}
}

.ant-menu,
.ant-menu-root,
.ant-menu-inline,
.ant-menu-dark,
.ant-menu-light,
.ant-menu-vertical {
	background: #ffffff;
	.ant-menu-item,
	.ant-menu-item-selected {
		margin: 0 !important;
		width: 100%;
		color: rgba(0, 0, 0, 0.65) !important;

		&:after {
			position: absolute;
			top: 0;
			right: 0;
			content: " ";
			width: 3px;
			background: @primary-color;
		}
	}

	.ant-menu-item {
		width: 100% !important;
		margin: 4px 0 8px 0 !important;
	}
	.ant-menu-title-content {
		transition: none;
	}
	.ant-menu-item-selected {
		font-weight: bold;
		.ant-menu-title-content {
			color: @primary-color !important;
		}
		&:hover {
			color: @primary-color !important;
		}
	}
	.ant-menu-item-active {
		.ant-menu-title-content {
			color: @primary-color !important;
		}
	}
}
.ant-table,
.ant-table-middle {
	.ant-table-container {
		.ant-table-content {
			.ant-table-tbody,
			.ant-table-thead {
				tr {
					td,
					th {
						padding: 10px 10px;
					}
				}
			}
		}
	}
}
.ant-switch {
	&:focus {
		outline: none;
	}
}

.ant-btn-primary {
	box-shadow: none;
}
.ant-tabs .ant-tabs-tab {
	padding: 12px 16px;
}
.ant-btn-default.ant-btn-dangerous {
	background: #ff4d4f;
	color: #fff;
}
.ant-btn-default.ant-btn-dangerous:not(:disabled):hover {
	color: #fff;
	background: #ff7875;
}
.ant-select-dropdown {
	padding: 0;
}
</style>
