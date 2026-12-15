import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

export interface ChecklistEntry {
  id: string
  label: string
  category: string
  done: boolean
}

export const checklistCategories = [
  'Doklady a peniaze',
  'Oblečenie',
  'Elektronika',
  'Zdravie a hygiena',
  'Pred odchodom',
]

const STORAGE_KEY = 'japan-checklist-v1'

function defaultItems(): ChecklistEntry[] {
  const raw: [string, string][] = [
    ['Doklady a peniaze', 'Cestovný pas (skontroluj platnosť)'],
    ['Doklady a peniaze', 'Kreditná karta a hotovosť v jenoch'],
    ['Doklady a peniaze', 'Cestovné poistenie'],
    ['Doklady a peniaze', 'Letenky a potvrdenia ubytovania'],
    ['Oblečenie', 'Pohodlná obuv na veľa chodenia'],
    ['Oblečenie', 'Oblečenie podľa ročného obdobia'],
    ['Oblečenie', 'Pršiplášť alebo dáždnik'],
    ['Oblečenie', 'Ponožky bez dier (v chrámoch sa vyzúvaš)'],
    ['Elektronika', 'Adaptér do zásuvky'],
    ['Elektronika', 'Powerbanka a nabíjačky'],
    ['Elektronika', 'Slúchadlá'],
    ['Elektronika', 'eSIM alebo pocket WiFi'],
    ['Zdravie a hygiena', 'Osobné lieky'],
    ['Zdravie a hygiena', 'Hygienické potreby'],
    ['Zdravie a hygiena', 'Náplasti a dezinfekcia'],
    ['Pred odchodom', 'Skontrolovať vstupné podmienky do Japonska'],
    ['Pred odchodom', 'Informovať banku o ceste do zahraničia'],
    ['Pred odchodom', 'Stiahnuť offline mapy'],
    ['Pred odchodom', 'Rezervovať ubytovanie a hlavné vstupy'],
  ]

  return raw.map(([category, label], index) => ({
    id: `default-${index}`,
    label,
    category,
    done: false,
  }))
}

function isEntry(value: unknown): value is ChecklistEntry {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return (
    typeof v.id === 'string' &&
    typeof v.label === 'string' &&
    typeof v.category === 'string' &&
    typeof v.done === 'boolean'
  )
}

function load(): ChecklistEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultItems()
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return defaultItems()
    return parsed.filter(isEntry)
  } catch {
    return defaultItems()
  }
}

export const useChecklistStore = defineStore('checklist', () => {
  const items = ref<ChecklistEntry[]>(load())

  const total = computed(() => items.value.length)
  const doneCount = computed(() => items.value.filter((item) => item.done).length)
  const percent = computed(() => (total.value === 0 ? 0 : Math.round((doneCount.value / total.value) * 100)))

  function add(label: string, category: string) {
    items.value.push({ id: crypto.randomUUID(), label, category, done: false })
  }

  function remove(id: string) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function uncheckAll() {
    items.value.forEach((item) => {
      item.done = false
    })
  }

  function resetAll() {
    items.value = defaultItems()
  }

  watch(
    items,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        // ak je úložisko nedostupné, zoznam funguje ďalej len v pamäti
      }
    },
    { deep: true },
  )

  return { items, total, doneCount, percent, add, remove, uncheckAll, resetAll }
})