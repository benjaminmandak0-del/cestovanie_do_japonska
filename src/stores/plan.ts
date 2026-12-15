import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

export interface PlanItem {
  destinationId: string
  days: number
  note: string
}

interface StoredPlan {
  items: PlanItem[]
  startDate: string
}

const STORAGE_KEY = 'japan-plan-v2'

function isPlanItem(value: unknown): value is PlanItem {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return typeof v.destinationId === 'string' && typeof v.days === 'number' && typeof v.note === 'string'
}

function load(): StoredPlan {
  const empty: StoredPlan = { items: [], startDate: '' }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return empty
    const p = parsed as Record<string, unknown>
    return {
      items: Array.isArray(p.items) ? p.items.filter(isPlanItem) : [],
      startDate: typeof p.startDate === 'string' ? p.startDate : '',
    }
  } catch {
    return empty
  }
}

export const usePlanStore = defineStore('plan', () => {
  const saved = load()
  const items = ref<PlanItem[]>(saved.items)
  const startDate = ref(saved.startDate)

  const count = computed(() => items.value.length)
  const totalDays = computed(() => items.value.reduce((sum, item) => sum + item.days, 0))

  function has(id: string): boolean {
    return items.value.some((item) => item.destinationId === id)
  }

  function add(id: string) {
    if (!has(id)) {
      items.value.push({ destinationId: id, days: 2, note: '' })
    }
  }

  function remove(id: string) {
    items.value = items.value.filter((item) => item.destinationId !== id)
  }

  function toggle(id: string) {
    if (has(id)) {
      remove(id)
    } else {
      add(id)
    }
  }

  function move(index: number, delta: number) {
    const target = index + delta
    if (target < 0 || target >= items.value.length) return
    const list = [...items.value]
    const moved = list[index]
    const other = list[target]
    if (!moved || !other) return
    list[index] = other
    list[target] = moved
    items.value = list
  }

  function clear() {
    items.value = []
    startDate.value = ''
  }

  watch(
    [items, startDate],
    () => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ items: items.value, startDate: startDate.value }),
        )
      } catch {
        // ak je úložisko nedostupné, plán funguje ďalej len v pamäti
      }
    },
    { deep: true },
  )

  return { items, startDate, count, totalDays, has, add, remove, toggle, move, clear }
})