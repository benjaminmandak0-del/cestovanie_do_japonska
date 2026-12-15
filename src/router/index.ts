import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  linkActiveClass: 'active',
  linkExactActiveClass: 'active',
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    { path: '/destinacie', name: 'destinations', component: () => import('../views/DestinationsView.vue') },
    { path: '/destinacie/:id', name: 'destination-detail', component: () => import('../views/DestinationDetailView.vue') },
    { path: '/galeria', name: 'gallery', component: () => import('../views/GalleryView.vue') },
    { path: '/plan', name: 'plan', component: () => import('../views/PlanView.vue') },
    { path: '/rozpocet', name: 'budget', component: () => import('../views/BudgetView.vue') },
    { path: '/checklist', name: 'checklist', component: () => import('../views/ChecklistView.vue') },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router