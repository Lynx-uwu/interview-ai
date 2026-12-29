<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="layout-page">
    <RouterView />
    <van-tabbar route>
      <van-tabbar-item replace to="/home" icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item replace to="/collect" icon="star-o">收藏</van-tabbar-item>
      <van-tabbar-item replace to="/like" icon="like-o">喜欢</van-tabbar-item>
      <van-tabbar-item replace to="/user" icon="user-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<style lang="scss" scoped>
.layout-page {
  min-height: 100vh;
  padding-bottom: 50px;
  box-sizing: border-box;
}
</style>
