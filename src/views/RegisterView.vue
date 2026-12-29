<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const username = ref('')
const password = ref('')

const onSubmit = () => {
  console.log('注册表单数据', username.value, password.value)
  router.push('/login')
}
</script>

<template>
  <div class="register-page">
    <van-nav-bar title="注册" />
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
        autocomplete="new-password"
        :rules="[{ required: true, message: '请输入密码' }]"
      />
      <div class="btn-wrap">
        <van-button round block type="primary" native-type="submit">注册</van-button>
      </div>
    </van-form>
    <div class="to-login">
      <span @click="router.push('/login')">已有账号？去登录</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  background-color: #fff;

  .btn-wrap {
    padding: 30px 16px 0;
  }

  .to-login {
    padding: 16px;
    text-align: center;
    font-size: 14px;
    color: #969799;
  }
}
</style>
