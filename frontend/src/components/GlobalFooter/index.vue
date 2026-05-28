<template>
	<a-layout-footer class="tw-px-6 tw-py-12 tw-text-center footer" v-if="userInfo.copyright_config">
		<div v-html="content"></div>
	</a-layout-footer>
</template>

<script setup>
import { getCopyRight } from "@/api/copyright-config";
import { useUserStore } from "@/store/useUserStore";

const content = ref(undefined);
const { userInfo } = storeToRefs(useUserStore());

const getContentFn = async () => {
	const res = await getCopyRight();
	content.value = res.data.content;
};

onMounted(() => {
	getContentFn();
});
</script>

<style lang="less" scoped>
.footer {
	background: #f0f2f5;
	color: rgba(0, 0, 0, 0.65);
}
</style>
