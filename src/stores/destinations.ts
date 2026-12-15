import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { destinations as allDestinations, type Destination } from '../data/content'

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export const useDestinationsStore = defineStore('destinations', () => {
  const items = ref<Destination[]>([...allDestinations])
  const search = ref('')
  const region = ref('Všetko')

  const regions = computed(() => ['Všetko', ...Array.from(new Set(items.value.map((d) => d.region)))])

  const filtered = computed(() => {
    const query = normalize(search.value.trim())
    return items.value.filter(
      (d) =>
        (region.value === 'Všetko' || d.region === region.value) &&
        normalize(d.name).includes(query),
    )
  })

  function getById(id: string): Destination | undefined {
    return items.value.find((d) => d.id === id)
  }

  return { items, search, region, regions, filtered, getById }
})