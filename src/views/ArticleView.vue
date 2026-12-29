<script lang="ts" setup>
import { showConfirmDialog, showSuccessToast, showToast } from 'vant'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import defaultAvatar from '@/assets/default-avatar.png'
import {
  getArticleDetailAPI,
  removeArticleAPI,
  updateCollectAPI,
  updateLikeAPI,
  type ArticleRowItem,
} from '@/apis/article'
import { getUserInfoAPI } from '@/apis/user'
import { getAvatarUrl } from '@/utils/avatar'

// 获取页面路由
const route = useRoute()
const router = useRouter()
// 获取路由参数 id
const id = route.params.id
// 文章详情
const article = ref<ArticleRowItem>()

// 获取文章详情
const getArticleDetail = async () => {
  // 调用获取文章详情接口
  const res = await getArticleDetailAPI(id as string)
  // 保存文章数据
  article.value = res.data
}

getArticleDetail()

// 当前登录用户（用于判断是不是本人发布的帖子）
const username = ref('')

const getUserInfo = async () => {
  const res = await getUserInfoAPI()
  username.value = res.data.username
}

getUserInfo()

// 只有本人发布的帖子才显示编辑/删除
const isOwner = computed(() => !!article.value && article.value.creator === username.value)

// 编辑帖子
const goEdit = () => {
  if (!article.value) return
  router.push(`/post/edit/${article.value.id}`)
}

// 删除帖子
const onDelete = async () => {
  if (!article.value) return
  try {
    await showConfirmDialog({
      title: '删除帖子',
      message: '确定要删除这篇帖子吗？删除后不可恢复',
    })
  } catch {
    return
  }
  await removeArticleAPI(article.value.id)
  showSuccessToast('删除成功')
  router.replace('/home')
}

// 头像加载失败（例如 http 图片在 https 页面被拦截）时，回退到本地默认头像
const onAvatarError = (e: Event) => {
  const img = e.target as HTMLImageElement
  if (img.dataset.fallback) return
  img.dataset.fallback = '1'
  img.src = defaultAvatar
}

// 点赞 / 取消点赞
const toggleLike = async () => {
  if (!article.value) return
  article.value.likeFlag = article.value.likeFlag === 1 ? 0 : 1
  await updateLikeAPI(article.value.id)
  if (article.value.likeFlag) {
    article.value.likeCount++
    showSuccessToast('点赞成功')
  } else {
    article.value.likeCount--
    showToast('取消点赞')
  }
}

// 收藏 / 取消收藏
const toggleCollect = async () => {
  if (!article.value) return
  article.value.collectFlag = article.value.collectFlag === 1 ? 0 : 1
  await updateCollectAPI(article.value.id)
  if (article.value.collectFlag === 1) {
    showSuccessToast('收藏成功')
  } else {
    showToast('取消收藏')
  }
}
</script>

<template>
  <div class="detail-page">
    <van-nav-bar left-text="返回" left-arrow @click-left="router.back()" fixed title="面经详情">
      <template #right>
        <template v-if="isOwner">
          <span class="nav-btn" @click="goEdit">编辑</span>
          <span class="nav-btn" @click="onDelete">删除</span>
        </template>
      </template>
    </van-nav-bar>
    <header class="header">
      <h1>{{ article?.stem }}</h1>
      <p>
        {{ article?.createdAt }} | {{ article?.views }} 浏览量 | {{ article?.likeCount }} 点赞数
      </p>
      <p>
        <img :src="getAvatarUrl(article?.avatar)" alt="" @error="onAvatarError" />
        <span>{{ article?.creator }}</span>
      </p>
    </header>

    <!-- ⚠️ 注意：这里使用 v-html -->
    <main class="body" v-html="article?.content"></main>

    <div class="opt">
      <van-icon
        @click="toggleCollect"
        :class="{ active: article?.collectFlag === 1 }"
        name="star-o"
      />
      <van-icon @click="toggleLike" :class="{ active: article?.likeFlag === 1 }" name="like-o" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.detail-page {
  margin-top: 44px;
  overflow: hidden;
  padding: 0 15px;

  .header {
    h1 {
      font-size: 24px;
    }

    p {
      color: #999;
      font-size: 12px;
      display: flex;
      align-items: center;
    }

    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
    }
  }

  .nav-btn {
    margin-left: 10px;
    font-size: 14px;
    color: var(--van-primary-color);
  }

  .opt {
    position: fixed;
    bottom: 100px;
    right: 0;

    > .van-icon {
      margin-right: 20px;
      background: #fff;
      width: 40px;
      height: 40px;
      line-height: 40px;
      text-align: center;
      border-radius: 50%;
      box-shadow: 2px 2px 10px #ccc;
      font-size: 18px;

      &.active {
        background: #fec635;
        color: #fff;
      }
    }
  }
}
</style>
