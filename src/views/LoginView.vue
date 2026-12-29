<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showLoadingToast, showSuccessToast } from 'vant'

import { loginAPI } from '@/apis/user'
import { setStorageToken } from '@/utils/storage'

const username = ref('')
const password = ref('')

// 获取 vue 路由器实例，需要写到 setup 顶级，不能嵌套到其他函数中
const router = useRouter()

const onSubmit = async () => {
  showLoadingToast({
    message: '登录中...', // 提示文案
    forbidClick: true, // 禁止背景点击，防止用户重复登录
  })
  // 调用登录接口
  const res = await loginAPI({
    username: username.value,
    password: password.value,
  })
  // 登录成功，将 token 持久化存储到本地存储
  setStorageToken(res.data.token)
  // 成功轻提示
  showSuccessToast('登录成功')
  // 登录成功，跳转到首页
  router.push('/home')
}
</script>

<template>
  <div class="login-page">
    <van-nav-bar title="登录" />
    <van-form @submit="onSubmit">
      <van-field
        v-model="username"
        name="username"
        label="用户名"
        placeholder="请输入用户名"
        autocomplete="username"
        :rules="[{ required: true, message: '请输入用户名' }]"
      />
      <van-field
        v-model="password"
        type="password"
        name="password"
        label="密码"
        placeholder="请输入密码"
        autocomplete="current-password"
        :rules="[{ required: true, message: '请输入密码' }]"
      />
      <div class="btn-wrap">
        <van-button round block type="primary" native-type="submit">登录</van-button>
      </div>
    </van-form>
    <div class="to-register">
      <span @click="router.push('/register')">没有账号？去注册</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background-color: #fff;

  .btn-wrap {
    padding: 30px 16px 0;
  }

  .to-register {
    padding: 16px;
    text-align: center;
    font-size: 14px;
    color: #969799;
  }
}
</style>
