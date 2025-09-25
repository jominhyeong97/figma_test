import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomePage from './pages/HomePage.vue'
import SchedulePage from './pages/SchedulePage.vue'
import ProfilePage from './pages/ProfilePage.vue'
import './style.css'

const routes = [
  { path: '/', component: HomePage },
  { path: '/schedule', component: SchedulePage },
  { path: '/profile', component: ProfilePage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
