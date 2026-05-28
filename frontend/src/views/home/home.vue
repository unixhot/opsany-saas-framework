<template>
	<a-card>
		<a-button type="primary" @click="$router.push({ name: 'detail' })">跳转到详情页</a-button>
		<div class="tw-mt-3">{{ $t("home.title") }}</div>
	</a-card>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t } = useI18n();

console.log(t("home.title"));
</script>

<style lang="less"></style>
