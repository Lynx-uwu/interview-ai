<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>

<style>
:root:root {
  --van-primary-color: #fa6d1d;
}

body {
  margin: 0;
  background-color: #f5f5f5;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, Segoe UI, Arial, Roboto,
    'PingFang SC', 'Hiragino Sans GB', 'Microsoft Yahei', sans-serif;
  /* 移动端页面禁止选中文本，避免拖动/滑动时误选整页文字 */
  -webkit-user-select: none;
  user-select: none;
}

/* 输入框保留可选中、可编辑 */
input,
textarea {
  -webkit-user-select: text;
  user-select: text;
}
</style>
