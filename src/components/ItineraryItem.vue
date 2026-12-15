<script setup lang="ts">
import { computed } from 'vue'
import { getImage, type Destination } from '../data/content'

const props = defineProps<{
  destination: Destination
  index: number
  dayLabel: string
  dateLabel: string
  isFirst: boolean
  isLast: boolean
}>()

const emit = defineEmits<{
  move: [delta: number]
  remove: []
}>()

const days = defineModel<number>('days', { required: true })
const note = defineModel<string>('note', { default: '' })

const MIN_DAYS = 1
const MAX_DAYS = 14

const imageUrl = computed(() => getImage(props.destination.image))

function changeDays(delta: number) {
  days.value = Math.min(MAX_DAYS, Math.max(MIN_DAYS, days.value + delta))
}
</script>

<template>
  <div class="card">
    <div class="card-body">
      <div class="d-flex gap-3">
        <img v-if="imageUrl" :src="imageUrl" :alt="destination.name" class="thumb rounded" />
        <div
          v-else
          class="thumb rounded d-flex align-items-center justify-content-center text-white fs-3"
          :style="{ backgroundColor: destination.color }"
        >
          {{ destination.kanji }}
        </div>

        <div class="flex-grow-1">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div>
              <div class="small text-secondary">{{ index + 1 }}. zastávka</div>
              <h3 class="h5 mb-0">
                <RouterLink
                  :to="{ name: 'destination-detail', params: { id: destination.id } }"
                  class="text-decoration-none"
                >
                  {{ destination.name }}
                </RouterLink>
              </h3>
              <div class="small day-label">
                {{ dayLabel }}<span v-if="dateLabel" class="text-secondary"> · {{ dateLabel }}</span>
              </div>
            </div>

            <div class="btn-group btn-group-sm" role="group" aria-label="Akcie">
              <button
                type="button"
                class="btn btn-outline-secondary"
                :disabled="isFirst"
                aria-label="Posunúť vyššie"
                @click="emit('move', -1)"
              >
                <i class="bi bi-arrow-up"></i>
              </button>
              <button
                type="button"
                class="btn btn-outline-secondary"
                :disabled="isLast"
                aria-label="Posunúť nižšie"
                @click="emit('move', 1)"
              >
                <i class="bi bi-arrow-down"></i>
              </button>
              <button type="button" class="btn btn-outline-danger" aria-label="Odstrániť" @click="emit('remove')">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>

          <div class="d-flex flex-wrap align-items-center gap-3 mt-3">
            <div class="d-flex align-items-center gap-2">
              <span class="small text-secondary">Počet dní</span>
              <button
                type="button"
                class="btn btn-outline-secondary btn-sm"
                :disabled="days <= MIN_DAYS"
                aria-label="Menej dní"
                @click="changeDays(-1)"
              >
                <i class="bi bi-dash"></i>
              </button>
              <span class="fw-medium days-value">{{ days }}</span>
              <button
                type="button"
                class="btn btn-outline-secondary btn-sm"
                :disabled="days >= MAX_DAYS"
                aria-label="Viac dní"
                @click="changeDays(1)"
              >
                <i class="bi bi-plus"></i>
              </button>
            </div>

            <input
              v-model="note"
              type="text"
              class="form-control form-control-sm note-input"
              placeholder="Poznámka (ubytovanie, tipy...)"
              aria-label="Poznámka"
              maxlength="120"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.thumb {
  width: 88px;
  height: 88px;
  object-fit: cover;
  flex-shrink: 0;
}

.day-label {
  color: var(--vermilion);
  font-weight: 500;
}

.days-value {
  min-width: 1.5rem;
  text-align: center;
}

.note-input {
  flex: 1 1 220px;
  min-width: 180px;
}
</style>