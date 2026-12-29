<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import defaultAvatar from '@/assets/default-avatar.png'
import { getUserInfoAPI, logoutAPI, type UserInfo } from '@/apis/user'
import { getAvatarUrl } from '@/utils/avatar'
import { removeStorageToken } from '@/utils/storage'

const router = useRouter()

const userInfo = ref<UserInfo>()

// 获取用户信息
const getUserInfo = async () => {
  const res = await getUserInfoAPI()
  userInfo.value = res.data
}

getUserInfo()

// 头像加载失败（例如 http 图片在 https 页面被拦截）时，回退到本地默认头像
const onAvatarError = (e: Event) => {
  const img = e.target as HTMLImageElement
  if (img.dataset.fallback) return
  img.dataset.fallback = '1'
  img.src = defaultAvatar
}

// 退出登录
const logout = async () => {
  await logoutAPI()
  // 清除 token
  removeStorageToken()
  // 跳转到登录页
  router.push('/login')
}
</script>

<template>
  <div class="user-page">
    <div class="user">
      <img :src="getAvatarUrl(userInfo?.avatar)" alt="" @error="onAvatarError" />
      <h3>{{ userInfo?.username }}</h3>
    </div>

    <van-grid clickable :column-num="3" :border="false">
      <van-grid-item icon="clock-o" text="历史记录" to="/" />
      <van-grid-item icon="bookmark-o" text="我的收藏" to="/collect" />
      <van-grid-item icon="thumb-circle-o" text="我的点赞" to="/like" />
    </van-grid>

    <van-cell-group class="mt20">
      <van-cell title="写帖子" is-link to="/post/create" />
      <van-cell title="推荐分享" is-link />
      <van-cell title="意见反馈" is-link />
      <van-cell title="关于我们" is-link />
      <van-cell title="退出登录" is-link @click="logout" />
    </van-cell-group>
  </div>
</template>

<style lang="scss" scoped>
.user-page {
  padding: 0 10px;
  background: #f5f5f5;
  height: 100vh;

  .mt20 {
    margin-top: 20px;
  }

  .user {
    display: flex;
    padding: 20px 0;
    align-items: center;

    img {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      overflow: hidden;
    }

    h3 {
      margin: 0;
      padding-left: 20px;
      font-size: 18px;
    }
  }
}
</style>
