import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    { path: '/destinacie', name: 'destinations', component: () => import('../views/DestinationsView.vue') },
    { path: '/plan', name: 'plan', component: () => import('../views/PlanView.vue') },
    { path: '/rozpocet', name: 'budget', component: () => import('../views/BudgetView.vue') },
    { path: '/checklist', name: 'checklist', component: () => import('../views/ChecklistView.vue') },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
