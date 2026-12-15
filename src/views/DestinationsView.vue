<script setup lang="ts">
import { storeToRefs } from 'pinia'
import DestinationCard from '../components/DestinationCard.vue'
import { useDestinationsStore } from '../stores/destinations'
import { usePlanStore } from '../stores/plan'

const destinationsStore = useDestinationsStore()
const plan = usePlanStore()

const { search, region, regions, filtered } = storeToRefs(destinationsStore)
</script>

<template>
  <section>
    <div class="d-flex justify-content-between align-items-baseline mb-3">
      <h1 class="mb-0">Destinácie</h1>
      <RouterLink to="/plan">V pláne: <strong>{{ plan.count }}</strong></RouterLink>
    </div>

    <input
      v-model="search"
      type="search"
      class="form-control mb-3"
      placeholder="Hľadať mesto..."
      aria-label="Hľadať mesto"
    />

    <div class="d-flex flex-wrap gap-2 mb-4">
      <button
        v-for="r in regions"
        :key="r"
        type="button"
        class="btn btn-ink btn-sm"
        :class="{ active: region === r }"
        @click="region = r"
      >
        {{ r }}
      </button>
    </div>

    <div v-if="filtered.length" class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
      <div v-for="destination in filtered" :key="destination.id" class="col">
        <DestinationCard
          :destination="destination"
          :in-plan="plan.has(destination.id)"
          @toggle-plan="plan.toggle"
        />
      </div>
    </div>
    <p v-else class="text-secondary">Žiadne mesto nezodpovedá hľadaniu.</p>
  </section>
</template>