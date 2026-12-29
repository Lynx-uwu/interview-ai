<script setup lang="ts">
import { ref } from 'vue'

import ArticleItem from '@/components/ArticleItem.vue'
import { getOptListAPI, type ArticleRowItem } from '@/apis/article'

const list = ref<ArticleRowItem[]>([])
const current = ref(1)
const isLoading = ref(false)
const isFinished = ref(false)

// 获取我的喜欢（点赞）列表
const getList = async () => {
  const res = await getOptListAPI({
    optType: 1, // 操作类型：1 点赞
    page: current.value,
    pageSize: 10,
  })
  if (current.value === 1) {
    list.value = res.data.rows
  } else {
    list.value.push(...res.data.rows)
  }
  isLoading.value = false
  current.value++
  if (current.value > res.data.pageTotal) {
    isFinished.value = true
  }
}
</script>

<template>
  <div class="like-page">
    <van-nav-bar title="我的喜欢" />
    <van-list
      v-model:loading="isLoading"
      :finished="isFinished"
      @load="getList"
      finished-text="没有更多了"
    >
      <ArticleItem v-for="item in list" :key="item.id" :article="item" />
    </van-list>
  </div>
</template>

<style lang="scss" scoped>
.like-page {
  min-height: 100vh;
  background-color: #fff;
}
</style>
