<script setup lang="ts">
import { useRouter } from 'vue-router'

import defaultAvatar from '@/assets/default-avatar.png'
import type { ArticleRowItem } from '@/apis/article'
import { getAvatarUrl } from '@/utils/avatar'

// 子组件定义 Props 接收数据
const props = defineProps<{
  article: ArticleRowItem
}>()

const router = useRouter()

// 点击文章列表项，跳转到详情页
const goDetail = () => {
  router.push(`/article/${props.article.id}`)
}

// 头像加载失败（例如 http 图片在 https 页面被拦截）时，回退到本地默认头像
const onAvatarError = (e: Event) => {
  const img = e.target as HTMLImageElement
  if (img.dataset.fallback) return
  img.dataset.fallback = '1'
  img.src = defaultAvatar
}
</script>

<template>
  <van-cell class="article-item" @click="goDetail">
    <template #title>
      <div class="head">
        <img :src="getAvatarUrl(article.avatar)" alt="" @error="onAvatarError" />
        <div class="con">
          <p class="title van-ellipsis">{{ article.stem }}</p>
          <p class="other">{{ article.creator }} | {{ article.createdAt }}</p>
        </div>
      </div>
    </template>

    <template #label>
      <!-- ⚠️ 注意：这里通过 v-html 渲染富文本内容 -->
      <div class="body van-multi-ellipsis--l2" v-html="article.content"></div>
      <div class="foot">点赞 {{ article.likeCount }} | 浏览 {{ article.views }}</div>
    </template>
  </van-cell>
</template>

<style lang="scss" scoped>
.article-item {
  .head {
    display: flex;

    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
    }

    .con {
      flex: 1;
      overflow: hidden;
      padding-left: 10px;

      p {
        margin: 0;
        line-height: 1.5;

        &.title {
          width: 280px;
        }

        &.other {
          font-size: 10px;
          color: #999;
        }
      }
    }
  }

  .body {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin-top: 10px;
  }

  .foot {
    font-size: 12px;
    color: #999;
    margin-top: 10px;
  }
}
</style>
