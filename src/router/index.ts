import { createRouter, createWebHashHistory } from 'vue-router'

import { getStorageToken } from '@/utils/storage'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }
}

const router = createRouter({
  // 静态网站托管使用 hash 路由模式
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/article/:id',
      component: () => import('@/views/ArticleView.vue'), // 文章详情页（路由懒加载）
      meta: {
        title: '文章详情',
      },
    },
    {
      path: '/login',
      component: () => import('@/views/LoginView.vue'), // 登录页
      meta: {
        title: '登录',
      },
    },
    {
      path: '/register',
      component: () => import('@/views/RegisterView.vue'), // 注册页
      meta: {
        title: '注册',
      },
    },
    {
      path: '/post/create',
      component: () => import('@/views/PostEditView.vue'), // 写帖子
      meta: {
        title: '写帖子',
      },
    },
    {
      path: '/post/edit/:id',
      component: () => import('@/views/PostEditView.vue'), // 编辑帖子
      meta: {
        title: '编辑帖子',
      },
    },
    {
      path: '/',
      component: () => import('@/views/LayoutView.vue'), // 首页布局容器
      redirect: '/home', // 重定向到首页
      children: [
        {
          path: 'home',
          component: () => import('@/views/tabbar/HomeView.vue'), // 首页
          meta: {
            title: '首页',
          },
        },
        {
          path: 'collect',
          component: () => import('@/views/tabbar/CollectView.vue'), // 收藏
          meta: {
            title: '收藏',
          },
        },
        {
          path: 'like',
          component: () => import('@/views/tabbar/LikeView.vue'), // 喜欢
          meta: {
            title: '喜欢',
          },
        },
        {
          path: 'user',
          component: () => import('@/views/tabbar/UserView.vue'), // 我的
          meta: {
            title: '我的',
          },
        },
      ],
    },
  ],
})

// 路由白名单
const whiteList = ['/login', '/register']

// 路由守卫 - beforeEach 前置导航守卫
router.beforeEach((to) => {
  // 如有路由中有标题信息
  if (to.meta.title) {
    // 设置页面标题为：标题名称 | 网站名称
    document.title = to.meta.title + ' | 面经'
  }
  // 路由鉴权
  const token = getStorageToken()
  // 是否有 token
  if (token) {
    return true // 有 token 放行跳转到 to.path
  } else {
    // 判断是否为白名单
    if (whiteList.includes(to.path)) {
      return true // 白名单也放行
    } else {
      return '/login' // 重定向到登录页
    }
  }
})

export default router
