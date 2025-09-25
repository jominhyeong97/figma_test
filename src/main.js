import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomePage from './pages/HomePage.vue'
import NotificationPage from './pages/NotificationPage.vue'
import './style.css'

const routes = [
  { path: '/', component: HomePage },
  { path: '/notifications', component: NotificationPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
