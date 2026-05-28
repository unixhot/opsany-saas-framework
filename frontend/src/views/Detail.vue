<template>
	<ContentHeader>
		<template #right>
			<a-button type="primary" @click="$router.go(-1)"> <ArrowLeftOutlined></ArrowLeftOutlined> 返回</a-button>
		</template>
	</ContentHeader>
	<a-card>
		<a-button type="primary" @click="clickMessage">Message调用</a-button>
	</a-card>
</template>

<script setup>
import { App } from "ant-design-vue";

const { message } = App.useApp();

const clickMessage = () => {
	message.success("需要通过App.useApp()获取message对象");
};
</script>
