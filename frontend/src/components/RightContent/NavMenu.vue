<template>
	<a-select
		default-value="平台导航"
		style="width: 120px"
		:dropdownMatchSelectWidth="false"
		:dropdownMenuStyle="{ width: '100%', color: 'red', background: 'red' }"
		@dropdownVisibleChange="changeSelect"
		:getPopupContainer="triggerNode => triggerNode.parentNode"
		class="select">
		<template #suffixIcon>
			<CaretDownOutlined v-if="!openSelect" class="tw-text-white" />
			<CaretUpOutlined v-else class="tw-text-white" />
		</template>
		<template #dropdownRender>
			<div class="content" @mousedown="e => e.preventDefault()">
				<!-- //我的收藏 -->
				<div class="collect">
					<div class="collect_title">我的收藏</div>
					<div class="collect_content">
						<a
							v-for="item in user_collection"
							:key="item.id"
							:target="item.target == '_blank' ? '_blank' : '_self'"
							:href="item.nav_url"
							class="collect_content_box">
							<a-avatar class="box_left" shape="square" :src="config.baseUrlOfImg + item.nav_icon.icon_url"></a-avatar>
							<div class="box_center">
								<div>
									<a class="link_style" :title="item.nav_name">{{ item.nav_name }}</a>
									<a-tooltip v-if="item.target == '_blank'" title="新窗口打开">
										<img class="target_img" style="margin: 0 0 0 5px; width: 11px" src="~@/assets/image/新窗口打开-.png" alt="" />
									</a-tooltip>
									<a-tooltip v-else title="当前窗口打开">
										<img class="target_img" style="margin: 0 0 0 5px" src="~@/assets/image/当前窗口打开-.png" alt="" />
									</a-tooltip>
								</div>
								<div class="usernav_box_desc" :title="item.describe">
									{{ item.describe || "暂无描述" }}
								</div>
							</div>

							<div class="box_right" @mousedown="e => e.preventDefault()">
								<StarOutlined class="icon icon_bg" @click="handleCollect($event, item.id)" />
							</div>
						</a>
					</div>
				</div>
				<!-- 用户定义的导航 -->
				<div class="usernav">
					<div v-for="group in navInfo" :key="group.id" class="usernav_box">
						<div :title="group.group_name" class="usernav_box_title">
							{{ group.group_name }}
						</div>
						<a
							v-for="item in group.nav_list"
							:key="item.id"
							:target="item.target == '_blank' ? '_blank' : '_self'"
							:href="item.nav_url"
							class="usernav_box_item">
							<a-avatar class="box_left" shape="square" :src="config.baseUrlOfImg + item.nav_icon.icon_url"></a-avatar>
							<div class="box_center">
								<div>
									<a class="link_style" :title="item.nav_name">{{ item.nav_name }}</a>
									<a-tooltip v-if="item.target == '_blank'" title="新窗口打开">
										<img class="target_img" style="margin: 0 0 0 5px; width: 10px" src="~@/assets/image/新窗口打开-.png" alt="" />
									</a-tooltip>
									<a-tooltip v-else title="当前窗口打开">
										<img
											class="target_img"
											style="margin: 0 0 0 5px; width: 10px"
											src="~@/assets/image/当前窗口打开-.png"
											alt="" />
									</a-tooltip>
								</div>
								<div class="usernav_box_desc" :title="item.describe">
									{{ item.describe || "暂无描述" }}
								</div>
							</div>
							<div class="box_right" @mousedown="e => e.preventDefault()">
								<StarOutlined class="icon" @click="handleCollect($event, item.id)" :class="{ icon_bg: item.is_collection }" />
							</div>
						</a>
					</div>
				</div>
			</div>
		</template>
	</a-select>
</template>
<script setup>
import { getNavList, collection } from "@/api/navSetting";
import config from "@/config/defaultSetting";
import { color } from "@/hooks/useTheme";
import { useRgb } from "@/utils/util.js";

const user_collection = ref([]);
const navInfo = ref([]);
const openSelect = ref(false);

const getNav = async () => {
	const res = await getNavList();
	const {
		data: { user_collection: userCollection, nav_info },
	} = res;

	navInfo.value = nav_info;
	user_collection.value = userCollection;
};

const handleCollect = (e, id) => {
	e.preventDefault();
	collection({ nav_id: id }).then(res => {
		getNav();
	});
};
const changeSelect = isOpen => {
	openSelect.value = isOpen;
};

onMounted(() => {
	getNav();
});
</script>
<style scoped lang="less">
@primary-color: v-bind("color");

.select,
.ant-select {
	:deep(.ant-select-selector) {
		background-color: @primary-color;
		filter: brightness(1.1);
		border-radius: 25px;
		// border-color: @primary-color;
		border: none;
		transition: none;
		.ant-select-selection-item {
			color: #ffffff !important;
		}
	}
}
.content {
	max-height: calc(100vh - 80px);
	height: 100%;
	min-height: 300px;
	margin-bottom: 10px;
	display: flex;
	overflow: auto;
	.collect {
		width: 220px;
		height: auto;
		min-height: 300px;
		border-right: 2px solid #eeeeee;
		&_title {
			padding: 16px 10px 10px 20px;
			margin: 0 0 10px 0;
			border-bottom: 1px solid #eeeeee;
			font-weight: bold;
			color: rgba(0, 0, 0, 0.65);
		}
		&_content {
			&_box {
				padding: 10px 10px 10px 10px;
				display: flex;
				justify-content: space-between;
				align-items: center;
				cursor: pointer;
				.box_left {
					flex: 0 0 40px;
				}
				.box_center {
					flex: 1 1 140px;
				}
				.box_right {
					flex: 0 0 20px;
				}
				.link_style {
					color: #333333 !important;
				}
				&:hover {
					background: rgba(244, 249, 249, 1);
					.target_img {
						display: inline-block !important;
					}
					.link_style {
						color: @primary-color !important;
					}
				}
				.target_img {
					display: none;
				}
			}
		}
	}
	.usernav {
		width: max-content;
		height: 100%;
		display: flex;
		max-width: 880px;
		flex-wrap: wrap;
		margin: 0 10px 0 10px;
		&_box {
			display: flex;
			flex-flow: column;
			flex-wrap: wrap;
			min-width: 220px;
			&_title {
				padding: 16px 0px 10px 0px;
				border-bottom: 1px solid #eeeeee;
				font-weight: bold;
				margin: 0 10px 10px 10px;
				overflow: hidden;
				width: 200px;
				white-space: nowrap;
				text-overflow: ellipsis;
				color: rgba(0, 0, 0, 0.65);
			}
			&_item {
				display: flex;
				justify-content: space-between;
				padding: 10px 5px 10px 10px;
				align-items: center;
				cursor: pointer;
				.box_left {
					flex: 0 0 40px;
				}
				.box_center {
					flex: 1 1 140px;
				}
				.box_right {
					flex: 0 0 20px;
				}
				.link_style {
					color: #333333 !important;
				}
				&:hover {
					background: rgba(244, 249, 249, 1);
					.target_img {
						display: inline-block !important;
					}
					.link_style {
						color: @primary-color !important;
					}
					.icon {
						display: block !important;
					}
				}
				.target_img {
					display: none;
				}
			}
			&_desc {
				width: 140px;
				color: #888;
				padding-left: 10px;
				line-height: 20px;
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
				font-size: 12px;
			}
		}
	}
	.icon {
		cursor: pointer;
		color: #555;
		display: none;
	}
	.icon_bg {
		color: #ff9600;
		display: block !important;
	}

	.link_style {
		font-weight: 600;
		padding-left: 10px;
		color: #333333;
		max-width: 120px;
		text-overflow: ellipsis;
		overflow: hidden;
		vertical-align: middle;
		white-space: nowrap;
		display: inline-block !important;
		&::selection {
			color: #333 !important;
			background: #fff;
		}
	}
	:deep(.ant-avatar) {
		width: 40px;
		height: 40px;
	}
}
</style>
