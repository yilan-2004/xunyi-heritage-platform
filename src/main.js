import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElIcons from '@element-plus/icons-vue'

import App from './App.vue'
import router from './router'

// 全局样式
import '@/assets/styles/reset.scss'
import '@/assets/styles/global.scss'
import '@/assets/styles/animations.scss'

const app = createApp(App)

// 注册全部 Element 图标(便于页面里直接 <component :is="'...'">)
for (const [name, comp] of Object.entries(ElIcons)) {
  app.component(name, comp)
}

app.use(createPinia())
app.use(router)
app.use(ElementPlus)

app.mount('#app')