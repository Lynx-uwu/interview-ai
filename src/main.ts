import { createApp } from 'vue'
import { createPinia } from 'pinia'

// 手动导入 Toast / Dialog 函数式组件的 css 样式
import 'vant/es/toast/style'
import 'vant/es/dialog/style'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
