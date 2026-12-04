<script setup lang="ts">
import { ref } from 'vue'

interface NavLink {
  to: string
  label: string
}

const links: NavLink[] = [
  { to: '/', label: 'Domov' },
  { to: '/destinacie', label: 'Destinácie' },
  { to: '/plan', label: 'Môj plán' },
  { to: '/rozpocet', label: 'Rozpočet' },
  { to: '/checklist', label: 'Checklist' },
]

const isOpen = ref(false)
</script>

<template>
  <header class="navbar">
    <div class="navbar__inner">
      <RouterLink to="/" class="navbar__brand" @click="isOpen = false">Japonsko</RouterLink>

      <button
        class="navbar__toggle"
        type="button"
        :aria-expanded="isOpen"
        aria-label="Menu"
        @click="isOpen = !isOpen"
      >
        {{ isOpen ? 'Zavrieť' : 'Menu' }}
      </button>

      <nav class="navbar__links" :class="{ 'navbar__links--open': isOpen }">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" @click="isOpen = false">
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background: var(--ink);
  color: var(--paper);
  position: sticky;
  top: 0;
  z-index: 10;
}

.navbar__inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.25rem;
  min-height: 3.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.navbar__brand {
  font-weight: 700;
  font-size: 1.15rem;
  letter-spacing: 0.04em;
  color: var(--paper);
  text-decoration: none;
  border-left: 0.6rem solid var(--vermilion);
  padding-left: 0.6rem;
}

.navbar__links {
  display: flex;
  gap: 0.25rem;
}

.navbar__links a {
  color: var(--paper);
  text-decoration: none;
  padding: 0.5rem 0.85rem;
  border-bottom: 2px solid transparent;
}

.navbar__links a:hover {
  border-bottom-color: var(--paper);
}

.navbar__links a.router-link-exact-active {
  border-bottom-color: var(--vermilion);
}

.navbar__toggle {
  display: none;
  background: none;
  border: 1px solid var(--paper);
  color: var(--paper);
  padding: 0.35rem 0.8rem;
  cursor: pointer;
  font: inherit;
}

@media (max-width: 720px) {
  .navbar__toggle {
    display: block;
  }

  .navbar__links {
    display: none;
    flex-direction: column;
    width: 100%;
    padding-bottom: 0.75rem;
  }

  .navbar__links--open {
    display: flex;
  }
}
</style>