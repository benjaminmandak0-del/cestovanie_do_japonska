<script setup lang="ts">
import { computed } from 'vue'
import { getImage, type Destination } from '../data/content'

const props = defineProps<{
  destination: Destination
  inPlan: boolean
}>()

const emit = defineEmits<{
  'toggle-plan': [id: string]
}>()

const imageUrl = computed(() => getImage(props.destination.image))
</script>

<template>
  <div class="card h-100">
    <img v-if="imageUrl" :src="imageUrl" :alt="destination.name" class="card-img-top card-image" />
    <div
      v-else
      class="card-img-top card-image placeholder-image"
      :style="{ backgroundColor: destination.color }"
    >
      {{ destination.kanji }}
    </div>

    <div class="card-body d-flex flex-column">
      <div class="d-flex justify-content-between align-items-baseline">
        <h3 class="h5 card-title mb-0">{{ destination.name }}</h3>
        <span class="small text-secondary">{{ destination.region }}</span>
      </div>
      <p class="card-text text-secondary mt-2">{{ destination.description }}</p>

      <div class="d-flex flex-wrap gap-2 mt-auto">
        <RouterLink
          :to="{ name: 'destination-detail', params: { id: destination.id } }"
          class="btn btn-ink btn-sm"
        >
          Detail
        </RouterLink>
        <button
          type="button"
          class="btn btn-sm"
          :class="inPlan ? 'btn-japan' : 'btn-outline-danger'"
          @click="emit('toggle-plan', destination.id)"
        >
          {{ inPlan ? 'V pláne' : 'Pridať do plánu' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-image {
  height: 180px;
  object-fit: cover;
}

.placeholder-image {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 3rem;
}
</style>