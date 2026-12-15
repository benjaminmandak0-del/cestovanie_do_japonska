<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import GalleryImage from '../components/GalleryImage.vue'
import { galleryItems, getImage } from '../data/content'

type Filter = 'all' | 'tokio' | 'kjoto' | 'osaka' | 'ine'

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Všetko' },
  { key: 'tokio', label: 'Tokio' },
  { key: 'kjoto', label: 'Kjóto' },
  { key: 'osaka', label: 'Osaka' },
  { key: 'ine', label: 'Iné' },
]

const activeFilter = ref<Filter>('all')

const filtered = computed(() =>
  activeFilter.value === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.city === activeFilter.value),
)

// ---------- Zväčšený náhľad ----------
const openId = ref<string | null>(null)

const selectedIndex = computed(() => filtered.value.findIndex((item) => item.id === openId.value))
const selected = computed(() => (selectedIndex.value >= 0 ? filtered.value[selectedIndex.value] : undefined))
const selectedImage = computed(() => (selected.value ? getImage(selected.value.image) : ''))

function open(id: string) {
  openId.value = id
}

function close() {
  openId.value = null
}

function step(delta: number) {
  const list = filtered.value
  if (list.length === 0 || selectedIndex.value < 0) return
  const next = list[(selectedIndex.value + delta + list.length) % list.length]
  if (next) openId.value = next.id
}

function onKeydown(event: KeyboardEvent) {
  if (!selected.value) return
  if (event.key === 'Escape') close()
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <section>
    <div class="d-flex justify-content-between align-items-baseline mb-3">
      <h1 class="mb-0">Galéria</h1>
      <span class="text-secondary">Počet fotiek: {{ filtered.length }}</span>
    </div>

    <div class="d-flex flex-wrap gap-2 mb-4">
      <button
        v-for="filter in filters"
        :key="filter.key"
        type="button"
        class="btn btn-ink btn-sm"
        :class="{ active: activeFilter === filter.key }"
        @click="activeFilter = filter.key"
      >
        {{ filter.label }}
      </button>
    </div>

    <div class="gallery-grid">
      <GalleryImage v-for="item in filtered" :key="item.id" :item="item" @open="open" />
    </div>

    <!-- Lightbox -->
    <div
      v-if="selected"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="selected.title"
      @click.self="close"
    >
      <button type="button" class="lightbox__btn lightbox__close" aria-label="Zavrieť" @click="close">
        <i class="bi bi-x-lg"></i>
      </button>
      <button type="button" class="lightbox__btn lightbox__prev" aria-label="Predchádzajúca fotka" @click="step(-1)">
        <i class="bi bi-chevron-left"></i>
      </button>
      <button type="button" class="lightbox__btn lightbox__next" aria-label="Ďalšia fotka" @click="step(1)">
        <i class="bi bi-chevron-right"></i>
      </button>

      <figure class="lightbox__figure">
        <img v-if="selectedImage" :src="selectedImage" :alt="selected.title" class="lightbox__image" />
        <div v-else class="lightbox__placeholder" :style="{ backgroundColor: selected.color }"></div>
        <figcaption class="lightbox__caption">{{ selected.title }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  grid-auto-rows: 180px;
  gap: 0.75rem;
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1050;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(10, 14, 28, 0.92);
}

.lightbox__figure {
  margin: 0;
  max-width: 90vw;
  text-align: center;
}

.lightbox__image {
  display: block;
  max-width: 90vw;
  max-height: 75vh;
  border-radius: 0.5rem;
}

.lightbox__placeholder {
  width: min(80vw, 800px);
  height: 55vh;
  border-radius: 0.5rem;
}

.lightbox__caption {
  margin-top: 0.75rem;
  color: #fff;
  font-size: 1.1rem;
}

.lightbox__btn {
  position: absolute;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  font-size: 1.2rem;
}

.lightbox__btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.lightbox__close {
  top: 1rem;
  right: 1rem;
}

.lightbox__prev {
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
}

.lightbox__next {
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
}
</style>