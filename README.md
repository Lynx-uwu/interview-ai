# interview-ai

Vue3 + TypeScript 前端 AI 面经实战项目（移动端 H5 面经 App）。

## 技术栈

- Vue 3 + TypeScript + Vite
- Vue Router（路由）
- Pinia（状态管理）
- Vant（移动端 UI 组件库）
- Axios（请求）
- SCSS / ESLint / Prettier

## 项目目录结构

```
interview-ai/
├── public/                  # 静态资源（favicon 等）
├── src/
│   ├── apis/                # 请求接口模块（按业务模块封装 API）
│   ├── assets/              # 静态资源（样式、图片）
│   ├── components/          # 封装的公共组件
│   ├── router/              # 路由配置 + 路由守卫
│   ├── stores/              # Pinia 状态管理
│   ├── utils/               # 工具方法（request、storage 等）
│   ├── views/               # 项目页面
│   │   └── tabbar/          # 底部导航相关页面
│   ├── App.vue              # 根组件
│   └── main.ts              # 入口文件
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 常用命令

```sh
npm install        # 安装依赖
npm run dev        # 启动开发服务器
npm run build      # 打包
npm run lint       # 代码检查
npm run format     # 代码格式化
```
