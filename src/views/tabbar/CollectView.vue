<script setup lang="ts">
import { ref } from 'vue'

import ArticleItem from '@/components/ArticleItem.vue'
import { getOptListAPI, type ArticleRowItem } from '@/apis/article'

const list = ref<ArticleRowItem[]>([])
const current = ref(1)
const isLoading = ref(false)
const isFinished = ref(false)

// 获取我的收藏列表
const getList = async () => {
  const res = await getOptListAPI({
    optType: 2, // 操作类型：2 收藏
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
  <div class="collect-page">
    <van-nav-bar title="我的收藏" />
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
.collect-page {
  min-height: 100vh;
  background-color: #fff;
}
</style>
