import { createRouter, createWebHistory } from 'vue-router'


const routes = [
  { path: '/cadastro', component: Cadastro }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
