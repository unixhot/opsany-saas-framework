<template>
	<div style="height: 50px">
		<a-dropdown v-model="visible" @openChange="open => (visible = open)">
			<div class="tw-w-20 tw-text-center tw-cursor-pointer">
				<a-avatar class="tw-rounded-full" shape="square" size="small" :src="userInfo.icon_url" />
				<UpOutlined class="action_icon" :style="{ transform: `rotateX(${visible ? 0 : -180}deg)` }"></UpOutlined>
			</div>
			<template #overlay>
				<a-menu class="">
					<a-menu-item-group>
						<div class="tw-text-center">
							<strong class="tw-text-base">{{ userInfo.username }}</strong>
							<div class="tw-text-xs tw-text-[#888] tw-pt-1 tw-pb-2">
								<span>中文名称：</span> <span>{{ userInfo.ch_name || "暂无" }}</span>
							</div>
						</div>
					</a-menu-item-group>
					<a-menu-divider />
					<a-menu-item class="tw-px-1 tw-py-2 tw-pl-4" key="1">
						<a :href="otherAppUrl + '/workbench/#/personSetting/personCenter'"> <UserOutlined class="tw-pr-2" />个人设置 </a>
					</a-menu-item>
					<a-menu-item class="tw-px-1 tw-py-2 tw-pl-4" key="2" v-if="userInfo.role == 1">
						<a :href="otherAppUrl + '/rbac/#/'"> <SafetyCertificateOutlined class="tw-pr-2" />统一权限 </a>
					</a-menu-item>
					<a-menu-item class="tw-px-1 tw-py-2 tw-pl-4" key="3">
						<a :href="rootAppUrl + '/accounts/logout/'"> <LogoutOutlined class="tw-pr-2" />退出登录 </a>
					</a-menu-item>
				</a-menu>
			</template>
		</a-dropdown>
	</div>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { useUserStore } from "../../store/useUserStore";
import config from "@/config/defaultSetting";

const userStore = useUserStore();
const { userInfo } = storeToRefs(userStore);
const { otherAppUrl, rootAppUrl } = config;
const visible = ref(false);

userStore.getUserInfoAction();
</script>
<style scoped lang="less">
.action_icon {
	color: #fff;
	margin-left: 6px;
	font-size: 12px;
	// transition: all 0.3s;
}
</style>
