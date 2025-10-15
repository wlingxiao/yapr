import './assets/main.css'

import { createApp } from 'vue'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'
import router from './router'
import { VueMasonryPlugin } from 'vue-masonry'

const app = createApp(App)

app.use(VueMasonryPlugin)
app.use(ui)
app.use(router)

app.mount('#app')
