import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createStore } from 'vuex'
import router from './router/main.js'

const app = createApp(App)

const store = createStore({
  state() {
    return {
      // 全局状态
    }
  },
  mutations: {
    // 状态变更
  }
})

app.use(store)
app.use(router)
app.mount('#app')
