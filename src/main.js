import { createApp } from 'vue'
import { createPinia } from 'pinia'

//引入初始化样式
import "@/styles/common.scss"
import App from './App.vue'
import router from './router'
import {myPlugin} from "@/directives/index"
import {MYcomponents} from "@/components/index"
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(createPinia())
app.use(router)
app.use(MYcomponents)
app.use(myPlugin)
app.mount('#app')
