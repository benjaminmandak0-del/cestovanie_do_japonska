<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getImage } from '../data/content'
import { useDestinationsStore } from '../stores/destinations'
import { usePlanStore } from '../stores/plan'

const route = useRoute()
const destinationsStore = useDestinationsStore()
const plan = usePlanStore()

const destination = computed(() => destinationsStore.getById(String(route.params.id)))
const imageUrl = computed(() => (destination.value ? getImage(destination.value.image) : ''))
</script>

<template>
  <section v-if="destination">
    <RouterLink to="/destinacie" class="d-inline-block mb-3">← Späť na destinácie</RouterLink>

    <div class="row g-4">
      <div class="col-12 col-md-6">
        <img
          v-if="imageUrl"
          :src="imageUrl"
          :alt="destination.name"
          class="detail-image rounded-3 w-100"
        />
        <div
          v-else
          class="detail-image rounded-3 d-flex align-items-center justify-content-center text-white"
          :style="{ backgroundColor: destination.color }"
        >
          <span class="display-1">{{ destination.kanji }}</span>
        </div>
      </div>

      <div class="col-12 col-md-6">
        <h1 class="mb-1">{{ destination.name }}</h1>
        <p class="text-secondary">Región: {{ destination.region }}</p>
        <p>{{ destination.description }}</p>
        <p class="small text-secondary mb-0">Najlepšie obdobie</p>
        <p class="fw-medium">{{ destination.season }}</p>

        <button
          type="button"
          class="btn"
          :class="plan.has(destination.id) ? 'btn-japan' : 'btn-outline-danger'"
          @click="plan.toggle(destination.id)"
        >
          {{ plan.has(destination.id) ? 'V pláne (odstrániť)' : 'Pridať do plánu' }}
        </button>
      </div>
    </div>

    <h2 class="h4 mt-4">Čo vidieť</h2>
    <ul>
      <li v-for="item in destination.highlights" :key="item">{{ item }}</li>
    </ul>
  </section>

  <section v-else>
    <h1>Mesto sa nenašlo</h1>
    <RouterLink to="/destinacie">Späť na destinácie</RouterLink>
  </section>
</template>

<style scoped>
.detail-image {
  height: 320px;
  object-fit: cover;
}
</style>