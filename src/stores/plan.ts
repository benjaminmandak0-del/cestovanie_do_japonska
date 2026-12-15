import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'japan-plan-destinations'

function load(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

export const usePlanStore = defineStore('plan', () => {
  const ids = ref<string[]>(load())

  const count = computed(() => ids.value.length)

  function has(id: string): boolean {
    return ids.value.includes(id)
  }

  function toggle(id: string) {
    if (has(id)) {
      ids.value = ids.value.filter((x) => x !== id)
    } else {
      ids.value.push(id)
    }
  }

  watch(
    ids,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        // ak je úložisko nedostupné, plán funguje ďalej len v pamäti
      }
    },
    { deep: true },
  )

  return { ids, count, has, toggle }
})