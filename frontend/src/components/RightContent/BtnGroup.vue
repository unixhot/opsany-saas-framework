<template>
	<div class="content">
		<a-space :size="32">
			<a class="tw-text-white " :href="otherAppUrl + 'bastion/#/console/console'" target="_blank"
				><DesktopOutlined /> 控制台</a
			>
			<a class="tw-text-white " :href="otherAppUrl + 'workbench/#/'" target="_blank"><HomeOutlined /> 工作台</a>
		
			<a-dropdown class="message" :getPopupContainer="triggerNode => triggerNode.parentNode">
				<span class="tw-cursor-pointer">
					<BellOutlined /> 消息
					<span v-if="count" class="badge">{{ count }}</span>
				</span>
				<template #overlay>
					<div class="message_content">
						<div class="header">
							<div class="header_title">系统消息</div>
							<a class="header_right" :href="otherAppUrl + 'workbench/#/msgCenter/subscriptionSetting'">消息接收管理</a>
						</div>
						<a-spin :spinning="loading">
							<div v-if="msgList.length" style="background: #ffffff">
								<div class="desc" v-for="item in msgList" :key="item.id" @click="linkToMsgDesc(item.id)">
									<div class="desc_title">
										<a-badge color="green" v-if="!item.is_read" />
										<a-badge status="default" v-else />
										{{ item.message.title_one }}
									</div>
									<div class="desc_time">{{ item.message.create_time.split(".")[0] }}</div>
								</div>
								<div class="more">
									<a :href="otherAppUrl + 'workbench/#/msgCenter/messageManage'">
										<a-button v-if="showMore" type="link">查看更多</a-button>
									</a>
									<a-button type="link" @click="readAll">全部已读</a-button>
								</div>
							</div>
							<a-empty v-else style="padding: 20px 0; background: #ffffff" />
						</a-spin>
					</div>
				</template>
			</a-dropdown>

			<Support></Support>
		</a-space>
	</div>
</template>

<script setup>
import Support from "./Support.vue";
import config from "@/config/defaultSetting";
import { getUserMessageList, readAllMessage } from "@/api/messageManage";
import { color } from "@/hooks/useTheme";

const otherAppUrl = config.otherAppUrl;
const showMore = ref(false);
const loading = ref(false);
const msgList = ref([]);
const count = ref(0);
const intervalMessage = ref(null);
const { userInfo } = storeToRefs(useUserStore());

watch(
	userInfo,
	val => {
		if (val?.message_config) {
			if (intervalMessage.value) clearInterval(intervalMessage.value);
			intervalMessage.value = setInterval(() => {
				getMsgData(false);
			}, 1000 * 30);
		}
	},
	{ immidiate: true }
);

const readAll = () => {
	readAllMessage().then(res => {
		getMsgData();
	});
};
const getMsgData = (canLoading = true) => {
	if (canLoading) {
		loading.value = true;
	}
	const params = {
		current: 1,
		pageSize: 5,
	};
	getUserMessageList(params)
		.then(res => {
			msgList.value = res.data.message_list;
			count.value = res.data.not_read_count > 99 ? 99 + "+" : res.data.not_read_count;
			showMore.value = res.data.all_count > 5;
		})
		.finally(() => {
			loading.value = false;
		});
};
const linkToMsgDesc = id => {
	const url = otherAppUrl + `workbench/#/msgCenter/messageManage/messageManageDesc?id=${id}`;
	window.location.href = url;
};

onMounted(() => {
	getMsgData();
});
</script>
<style scoped lang="less">
.content {
	color: #fff;
	.message {
		display: inline-block;
		position: relative;
		text-align: center;
		.message_icon {
			transform: translateY(-1px);
		}
	}
	.badge {
		display: inline-block;
		padding: 1px 2px;
		min-width: 16px;
		min-height: 15px;
		line-height: 15px;
		text-align: center;
		background-color: #ff9900;
		color: #ffffff;
		border-radius: 50%;
		position: absolute;
		top: 4px;
		right: -15px;
		font-size: 10px;
	}
}

.message_content {
	width: 250px;
	min-height: 100px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px;
		border-bottom: 1px solid #eeeeee;
		background: #fafafa;
		&_title {
			font-weight: bold;
		}
		&_right {
			color: #0099ff;
			cursor: pointer;
		}
	}
	.desc {
		width: 100%;
		padding: 8px 10px;
		cursor: pointer;
		&:hover {
			background-color: #eeeeee;
		}
		div {
			overflow: hidden;
			word-break: break-all;
			white-space: nowrap;
			text-overflow: ellipsis;
		}
		&_title {
			color: #333333;
		}
		&_time {
			font-size: 14px;
			color: #666666;
		}
		&:not(:last-child) {
			border-bottom: 1px solid #eeeeee;
		}
	}
	.more {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 15px 10px;
		color: v-bind("color");
	}
}
</style>
