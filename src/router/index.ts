import { createRouter, createWebHistory } from 'vue-router'

import ArticleView from '@/views/ArticleView.vue'
import LayoutView from '@/views/LayoutView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import CollectView from '@/views/tabbar/CollectView.vue'
import HomeView from '@/views/tabbar/HomeView.vue'
import LikeView from '@/views/tabbar/LikeView.vue'
import UserView from '@/views/tabbar/UserView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/article/:id',
      component: ArticleView, // 文章详情页
    },
    {
      path: '/login',
      component: LoginView, // 登录页
    },
    {
      path: '/register',
      component: RegisterView, // 注册页
    },
    {
      path: '/',
      component: LayoutView, // 首页布局容器
      redirect: '/home', // 重定向到首页
      children: [
        {
          path: 'home',
          component: HomeView, // 首页
        },
        {
          path: 'collect',
          component: CollectView, // 收藏
        },
        {
          path: 'like',
          component: LikeView, // 喜欢
        },
        {
          path: 'user',
          component: UserView, // 我的
        },
      ],
    },
  ],
})

export default router
