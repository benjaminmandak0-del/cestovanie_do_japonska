<script setup lang="ts">
import { ref } from 'vue'

interface NavLink {
  to: string
  label: string
}

const links: NavLink[] = [
  { to: '/', label: 'Domov' },
  { to: '/destinacie', label: 'Destinácie' },
  { to: '/galeria', label: 'Galéria' },
  { to: '/plan', label: 'Môj plán' },
  { to: '/rozpocet', label: 'Rozpočet' },
  { to: '/checklist', label: 'Checklist' },
]

const isOpen = ref(false)

function closeMenu() {
  isOpen.value = false
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark sticky-top app-navbar">
    <div class="container">
      <RouterLink class="navbar-brand" to="/" @click="closeMenu">Japonsko</RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        aria-controls="mainNav"
        aria-label="Menu"
        :aria-expanded="isOpen"
        @click="isOpen = !isOpen"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="mainNav" class="collapse navbar-collapse" :class="{ show: isOpen }">
        <ul class="navbar-nav ms-auto">
          <li v-for="link in links" :key="link.to" class="nav-item">
            <RouterLink class="nav-link" :to="link.to" @click="closeMenu">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.app-navbar {
  background-color: var(--ink);
}

.navbar-brand {
  font-weight: 700;
  letter-spacing: 0.04em;
  border-left: 0.6rem solid var(--vermilion);
  padding-left: 0.6rem;
}

.nav-link {
  border-bottom: 2px solid transparent;
}

.nav-link.active {
  color: #fff;
  border-bottom-color: var(--vermilion);
}
</style>