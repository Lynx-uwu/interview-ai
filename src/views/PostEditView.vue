<script setup lang="ts">
import { showSuccessToast, showToast } from 'vant'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import {
  createArticleAPI,
  getArticleDetailAPI,
  updateArticleAPI,
} from '@/apis/article'

const route = useRoute()
const router = useRouter()

// 编辑模式带 id，发布模式没有
const id = typeof route.params.id === 'string' ? route.params.id : ''
const isEdit = !!id

const stem = ref('')
const content = ref('')

// HTML 转义，防止用户输入的内容被当成 HTML 执行
const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// 纯文本转简单 HTML（按行拆成段落）
const textToHtml = (text: string) =>
  text
    .split(/\r?\n/)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join('')

// 简单 HTML 转纯文本（编辑时回显）
const htmlToText = (html: string) =>
  html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

// 编辑模式：回显原内容
if (isEdit) {
  getArticleDetailAPI(id).then((res) => {
    stem.value = res.data.stem
    content.value = htmlToText(res.data.content)
  })
}

const onSubmit = async () => {
  if (!stem.value.trim()) {
    showToast('请输入标题')
    return
  }
  if (!content.value.trim()) {
    showToast('请输入内容')
    return
  }

  const payload = {
    stem: stem.value.trim(),
    content: textToHtml(content.value.trim()),
  }

  if (isEdit) {
    await updateArticleAPI({ id, ...payload })
    showSuccessToast('修改成功')
    router.replace(`/article/${id}`)
  } else {
    const res = await createArticleAPI(payload)
    showSuccessToast('发布成功')
    router.replace(`/article/${res.data.id}`)
  }
}
</script>

<template>
  <div class="post-edit-page">
    <van-nav-bar
      :title="isEdit ? '编辑帖子' : '写帖子'"
      left-arrow
      left-text="返回"
      @click-left="router.back()"
    />
    <van-form @submit="onSubmit">
      <van-field
        v-model="stem"
        name="stem"
        label="标题"
        placeholder="请输入标题"
        maxlength="50"
        show-word-limit
        :rules="[{ required: true, message: '请输入标题' }]"
      />
      <van-field
        v-model="content"
        name="content"
        type="textarea"
        rows="8"
        autosize
        label="内容"
        placeholder="分享一下你的面试经历吧~"
        :rules="[{ required: true, message: '请输入内容' }]"
      />
      <div class="btn-wrap">
        <van-button round block type="primary" native-type="submit">
          {{ isEdit ? '保存修改' : '发布' }}
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<style lang="scss" scoped>
.post-edit-page {
  min-height: 100vh;
  background-color: #fff;

  .btn-wrap {
    padding: 30px 16px 0;
  }
}
</style>
