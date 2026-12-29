# 项目规则文档

## 1. 项目目录结构

本项目采用标准的 Vue 3 项目结构，主要源代码位于 `src/` 目录下，遵循组件化、模块化的设计原则。

```
├── src/
│   ├── apis/            # API接口封装目录
│   ├── components/      # 可复用组件目录
│   ├── router/          # 路由配置目录
│   ├── stores/          # Pinia状态管理目录
│   ├── utils/           # 工具函数目录
│   ├── views/           # 页面视图目录
│   │   └── tabbar/      # 底部导航相关页面
│   ├── App.vue          # 应用入口组件
│   └── main.ts          # 应用入口文件
├── public/              # 静态资源目录
├── package.json         # 项目依赖配置
└── vite.config.ts       # Vite构建配置
```

### 主要目录说明

- **src/apis/**: 统一管理所有API接口，按功能模块划分文件
- **src/components/**: 存放公共可复用组件
- **src/views/**: 存放页面级组件，包括主页面和功能页面
- **src/router/**: 包含路由配置和路由守卫
- **src/utils/**: 存放工具函数，如网络请求、本地存储等
- **src/stores/**: Pinia状态管理

## 2. 项目技术栈

| 技术/框架  | 用途             |
| ---------- | ---------------- |
| Vue        | 前端框架         |
| TypeScript | 类型系统         |
| Vite       | 构建工具         |
| Vue Router | 路由管理         |
| Pinia      | 状态管理         |
| Vant       | UI组件库         |
| Axios      | HTTP请求库       |
| SCSS       | CSS预处理器      |
| ESLint     | 代码质量检查工具 |
| Prettier   | 代码格式化工具   |

## 3. 代码书写规范

### 3.1 组件开发规范

- **Vue 3 Composition API**: 统一使用 Composition API 和 script setup 语法

  ```typescript
  <script setup lang="ts">
  import { ref, onMounted } from 'vue'
  // 组件逻辑
  </script>
  ```

- **类型定义**: 严格使用 TypeScript 进行类型定义，接口分离到API文件中

  ```typescript
  export interface ArticleRowItem {
    id: string
    avatar: string
    collectFlag: number
    // 其他字段...
  }
  ```

- **样式处理**: 使用 SCSS 预处理器，组件样式添加 scoped 属性

  ```scss
  <style lang="scss" scoped>
  .detail-page {
    // 组件样式
  }
  </style>
  ```

### 3.2 API 接口规范

- **统一封装**: 所有API接口统一封装在 `src/apis/` 目录下
- **类型定义**: 为请求参数和返回数据创建TypeScript接口
- **Promise处理**: 使用 async/await 处理异步请求

```typescript
// API接口示例
export const getArticleDetailAPI = (id: string): Promise<ServiceResponse<ArticleRowItem>> => {
  return request.get('/h5/interview/show', {
    params: { id: id },
  })
}
```

### 3.3 工具函数规范

- **模块化**: 工具函数按功能模块化，如存储、网络请求等
- **类型安全**: 为工具函数添加类型定义
- **单一职责**: 每个工具函数职责单一，易于维护

```typescript
// 本地存储工具函数示例
export const setStorageToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token)
}
```

### 3.4 命名规范

- **变量/函数**: 使用小驼峰命名法 `camelCase`
- **常量**: 使用全大写加下划线 `CONSTANT_CASE`
- **接口/类型**: 使用大驼峰命名法 `PascalCase`
- **文件名**: 使用小驼峰命名法 `camelCase`

```typescript
// 常量定义示例
const OPT_TYPE = {
  LIKE: 1, // 点赞
  COLLECT: 2, // 收藏
}
```

### 3.5 注释规范

- **函数注释**: 添加函数级注释，说明函数功能、参数和返回值
- **代码注释**: 关键逻辑和复杂代码添加注释说明
- **类型注释**: 为复杂类型添加注释说明

## 4. 项目特有配置

### 4.1 路由配置

- **路由守卫**: 使用 beforeEach 进行路由鉴权和页面标题设置
- **动态路由**: 使用动态路由参数传递数据
- **路由白名单**: 配置无需登录即可访问的路由

```typescript
// 路由守卫示例
router.beforeEach((to) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title + ' | 面经'
  }
  // 路由鉴权逻辑...
})
```

### 4.2 HTTP请求配置

- **请求拦截器**: 统一添加 token 到请求头
- **响应拦截器**: 统一处理错误和数据格式化
- **基础URL**: 配置统一的API基础地址

```typescript
// Axios请求拦截器示例
request.interceptors.request.use(
  function (config) {
    const token = getStorageToken()
    if (token) {
      config.headers.Authorization = 'Bearer ' + token
    }
    return config
  },
  function (error) {
    return Promise.reject(error)
  },
)
```

### 4.3 UI组件库配置

- **按需引入**: 项目中使用了组件的按需引入方式
- **主题定制**: 通过CSS变量覆盖默认主题色

```css
/* 全局覆盖 Vant 主色调 */
:root:root {
  --van-primary-color: #fa6d1d;
}
```

## 5. 项目总结

本项目是一个基于 Vue 3 + TypeScript 的前端项目，使用 Vite 作为构建工具，采用组件化、模块化的开发方式。项目结构清晰，技术选型合理，代码规范统一，适合作为 Vue 3 项目开发的参考模板。
