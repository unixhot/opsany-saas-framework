<template>
    <div class="center">
        <img src="@/assets/image/platform_not_authorized.png" alt="" />
        <p>您暂未授权此平台，请联系管理员授权</p>
        <a :href="url + '/accounts/logout/'">
            <a-button type="primary">退出登录</a-button>
        </a>
    </div>
</template>

<script setup>
const url = window.API_ROOT.split("/")[0];
</script>

<style scoped>
.center {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
}
img {
    width: 360px;
    height: 360px;
    margin: -100px 0 50px 0;
}
p {
    font-size: 24px;
    color: #333;
}
</style>
