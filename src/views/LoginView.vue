<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const username = ref('')
const password = ref('')

const onSubmit = () => {
  console.log('登录表单数据', username.value, password.value)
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
