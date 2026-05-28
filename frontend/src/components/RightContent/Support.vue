<template>
	<span v-if="userInfo.support_config">
		<a-dropdown class="support" v-model="support_visible"  @openChange="open => (support_visible = open)">
			<span class="support_label">
				<CustomerServiceOutlined class="support_label_icon tw-ml-0 tw-text-[14px]" />
				<span>支持</span>
				<UpOutlined
					class="support_icon support_label_icon tw-mr-0 "
					:style="{ transform: `rotateX(${support_visible ? 0 : -180}deg)` }"></UpOutlined>
			</span>
			<template #overlay>
				<a-menu @click="clickMenu" class="custom_menu">
					<template v-for="(item, index) in support_list">
						<template v-if="item.show">
							<a-menu-item v-if="!item.divider && !item.is_version" class="menu_item" :key="index">
								<a-popover
									placement="left"
									v-if="item.tooltip"
									:title="null"
									arrowPointAtCenter
									:mouseLeaveDelay="0.2"
									overlayClassName="wechat_popover">
									<template #content>
										<div class="wechat_box">
											<img class="wechat_img" :src="item.tooltip_img" alt="" />
											<div>{{ item.tooltip_title }}</div>
										</div>
									</template>

									<div class="contentbox">
										<component :is="item.icon + 'Outlined'" class="icon"></component>
										<span class="title">{{ item.title }}</span>
									</div>
								</a-popover>
								<div v-else class="contentbox">
									<component v-if="item.icon" :is="item.icon + 'Outlined'" class="icon"></component>
									<span class="title">{{ item.title }}</span>
								</div>
							</a-menu-item>
							<a-menu-item-group v-if="item.is_version" class="version_box">
								<span class="title" slot="title">{{ item.title }}</span>
							</a-menu-item-group>
							<a-menu-divider v-if="item.divider" style="margin-top: 6px; margin-bottom: 8px" />
						</template>
					</template>
				</a-menu>
			</template>
		</a-dropdown>
	</span>
</template>

<script setup>
import { useUserStore } from "@/store/useUserStore";
import Icon, { FileTextOutlined, StarOutlined, MessageOutlined } from "@ant-design/icons-vue";

const { userInfo } = storeToRefs(useUserStore());
const support_visible = ref(false);

const support_list = computed(() => {
	return userInfo.value?.support_config_list || [];
});

const clickMenu = ({ key }) => {
	support_visible.value = !support_visible.value;
	const item = support_list.value[key];
	if (!item.url) return;
	window.open(item.url);
};
</script>

<style scoped lang="less">
.support {
	&_label {
		color: #fff;
		display: inline-block;
		height: 50px;
		line-height: 50px;
		cursor: pointer;

		&_icon {
			color: #fff;
			margin: 0 6px;
			// transition: all 0.3s;
			// transform: translateY(-1px);
			font-size: 12px;
		}
	}
}
.custom_menu {
	padding: 6px 0;
	:deep(.menu_item) {
		display: flex;
		align-items: center;
		padding: 0 !important;
		.contentbox {
			padding: 10px 18px;
			width: max-content;
			display: flex;
			align-items: center;
			.icon {
				color: #333333;
				margin-right: 8px;
			}
			.title {
				color: #333333;
			}
		}
	}
	:deep(.ant-dropdown-menu-item-group) {
		margin: 0px 0 8px 4px;
		cursor: default;
		.title {
			color: gray;
			font-size: 12px;
			padding-left: 6px;
			padding-bottom: 8px;
		}
	}
}
.wechat_box {
	margin: 0 auto;
	text-align: center;
	.wechat_img {
		margin-top: 2px;
		width: 92px;
		height: 92px;
	}
	> div {
		color: #666666;
		font-size: 12px;
		margin-top: 8px;
	}
}
.ant-dropdown-menu {
	border-radius: 6px;
}
</style>
