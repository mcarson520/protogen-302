import { createRouter, createWebHistory } from 'vue-router'
import Story from './pages/Story.vue'
import Explore from './pages/Explore.vue'
import About from './pages/About.vue'

const routes = [
  {
    path: '/',
    component: Story,
  },
  {
    path: '/explore',
    component: Explore,
  },
  {
    path: '/about',
    component: About,
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
