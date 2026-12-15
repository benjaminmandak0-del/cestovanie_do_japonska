<script setup lang="ts">
import { computed } from 'vue'
import ItineraryItem from '../components/ItineraryItem.vue'
import { useDestinationsStore } from '../stores/destinations'
import { usePlanStore } from '../stores/plan'

const plan = usePlanStore()
const destinationsStore = useDestinationsStore()

function dateForDay(day: number): Date | null {
  if (!plan.startDate) return null
  const [year, month, date] = plan.startDate.split('-').map(Number)
  if (!year || !month || !date) return null
  return new Date(year, month - 1, date + day - 1)
}

function formatDate(date: Date, withYear = false): string {
  return date.toLocaleDateString('sk-SK', {
    day: 'numeric',
    month: 'numeric',
    ...(withYear ? { year: 'numeric' } : {}),
  })
}

const rows = computed(() => {
  let day = 1
  return plan.items.flatMap((item, index) => {
    const destination = destinationsStore.getById(item.destinationId)
    if (!destination) return []

    const startDay = day
    const endDay = day + item.days - 1
    day += item.days

    const start = dateForDay(startDay)
    const end = dateForDay(endDay)

    let dateLabel = ''
    if (start && end) {
      dateLabel = item.days === 1 ? formatDate(start) : `${formatDate(start)} – ${formatDate(end)}`
    }

    return [
      {
        item,
        index,
        destination,
        dayLabel: item.days === 1 ? `Deň ${startDay}` : `Dni ${startDay}–${endDay}`,
        dateLabel,
      },
    ]
  })
})

const dateRange = computed(() => {
  const start = dateForDay(1)
  const end = dateForDay(plan.totalDays)
  if (!start || !end || plan.count === 0) return ''
  return `${formatDate(start, true)} – ${formatDate(end, true)}`
})

const available = computed(() => destinationsStore.items.filter((d) => !plan.has(d.id)))

function clearPlan() {
  if (window.confirm('Naozaj chceš vymazať celý plán?')) {
    plan.clear()
  }
}
</script>

<template>
  <section>
    <h1>Môj plán</h1>

    <div class="row g-3 mb-4">
      <div class="col-12 col-md-4">
        <label for="startDate" class="form-label small text-secondary mb-1">Dátum odchodu</label>
        <input id="startDate" v-model="plan.startDate" type="date" class="form-control" />
      </div>
      <div class="col-6 col-md-2">
        <div class="small text-secondary">Zastávky</div>
        <div class="fs-4 fw-medium">{{ plan.count }}</div>
      </div>
      <div class="col-6 col-md-2">
        <div class="small text-secondary">Dní spolu</div>
        <div class="fs-4 fw-medium">{{ plan.totalDays }}</div>
      </div>
      <div class="col-12 col-md-4">
        <div class="small text-secondary">Termín</div>
        <div class="fw-medium">{{ dateRange || 'Zadaj dátum odchodu' }}</div>
      </div>
    </div>

    <div v-if="plan.count === 0" class="alert alert-light border">
      Zatiaľ nemáš v pláne žiadne mesto.
      <RouterLink to="/destinacie">Vyber si destinácie</RouterLink>
      alebo pridaj mesto nižšie.
    </div>

    <div v-else class="d-flex flex-column gap-3 mb-4">
      <ItineraryItem
        v-for="row in rows"
        :key="row.item.destinationId"
        v-model:days="row.item.days"
        v-model:note="row.item.note"
        :destination="row.destination"
        :index="row.index"
        :day-label="row.dayLabel"
        :date-label="row.dateLabel"
        :is-first="row.index === 0"
        :is-last="row.index === plan.count - 1"
        @move="plan.move(row.index, $event)"
        @remove="plan.remove(row.item.destinationId)"
      />
    </div>

    <div v-if="available.length" class="mb-4">
      <h2 class="h5">Pridať do plánu</h2>
      <div class="d-flex flex-wrap gap-2">
        <button
          v-for="destination in available"
          :key="destination.id"
          type="button"
          class="btn btn-outline-danger btn-sm"
          @click="plan.add(destination.id)"
        >
          <i class="bi bi-plus-lg"></i> {{ destination.name }}
        </button>
      </div>
    </div>

    <button v-if="plan.count > 0" type="button" class="btn btn-outline-secondary btn-sm" @click="clearPlan">
      Vymazať plán
    </button>
  </section>
</template>