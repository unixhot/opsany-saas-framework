<template>
    <div class="center">
        <img src="@/assets/image/function_not_authorized.png" alt="" />
        <p>您暂未授权此功能，请联系管理员授权</p>
        <div >
            <a-button type="primary" @click="$router.go(-1)">返回</a-button>
        </div>
    </div>
</template>

<script setup>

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
