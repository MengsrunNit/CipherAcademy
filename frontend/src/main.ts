import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-khmer'
import './style.css'
import { createApp } from 'vue'
import { createWebHashHistory } from 'vue-router'
import App from './App.vue'
import { createAcademyRouter } from './router'

const router = createAcademyRouter(createWebHashHistory())
const app = createApp(App).use(router)
router.isReady().then(() => app.mount('#app'))
