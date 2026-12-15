<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import DestinationCard from '../components/DestinationCard.vue'
import GalleryImage from '../components/GalleryImage.vue'
import { destinations, galleryItems, getImage, heroSlides, seasons, type SeasonKey } from '../data/content'
import { usePlanStore } from '../stores/plan'

const router = useRouter()
const plan = usePlanStore()

// ---------- Hero ----------
const current = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const heroStyle = computed(() => {
  const slide = heroSlides[current.value]!
  const url = getImage(slide.image)
  return url ? { backgroundImage: `url(${url})` } : { backgroundColor: slide.color }
})

function go(index: number) {
  current.value = (index + heroSlides.length) % heroSlides.length
}

function stopTimer() {
  if (timer !== undefined) {
    clearInterval(timer)
    timer = undefined
  }
}

function startTimer() {
  stopTimer()
  timer = setInterval(() => go(current.value + 1), 5000)
}

onMounted(startTimer)
onUnmounted(stopTimer)

// ---------- Gyors tények és linkek ----------
const facts = [
  { icon: 'bi-cash-coin', label: 'Mena', value: 'Jen (JPY)' },
  { icon: 'bi-clock', label: 'Časový posun', value: '+7 alebo +8 h' },
  { icon: 'bi-flower1', label: 'Najlepšie obdobie', value: 'marec–apríl, okt.–nov.' },
]

const features = [
  { to: '/plan', title: 'Môj plán', description: 'denný itinerár cesty' },
  { to: '/rozpocet', title: 'Rozpočet', description: 'prepočet JPY a EUR' },
  { to: '/checklist', title: 'Checklist', description: 'čo zbaliť a vybaviť' },
]

// ---------- Vybrané destinácie ----------
const featured = destinations.slice(0, 3)

// ---------- Fráza dňa ----------
const phrases = [
  { japanese: 'ありがとう', romaji: 'Arigatō', slovak: 'Ďakujem' },
  { japanese: 'こんにちは', romaji: 'Konnichiwa', slovak: 'Dobrý deň' },
  { japanese: 'すみません', romaji: 'Sumimasen', slovak: 'Prepáčte (upútanie pozornosti)' },
  { japanese: 'おいしい', romaji: 'Oishii', slovak: 'Je to chutné' },
  { japanese: 'いくらですか', romaji: 'Ikura desu ka', slovak: 'Koľko to stojí?' },
  { japanese: 'トイレはどこですか', romaji: 'Toire wa doko desu ka', slovak: 'Kde je toaleta?' },
]

const phraseIndex = ref(0)
const phrase = computed(() => phrases[phraseIndex.value]!)

function nextPhrase() {
  phraseIndex.value = (phraseIndex.value + 1) % phrases.length
}

// ---------- Kedy cestovať ----------
const selectedSeason = ref<SeasonKey>('jar')
const currentSeason = computed(() => seasons.find((s) => s.key === selectedSeason.value) ?? seasons[0]!)

// ---------- Galéria ----------
const featuredGallery = galleryItems.slice(0, 5)

function goToGallery() {
  router.push({ name: 'gallery' })
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero rounded-3 overflow-hidden" :style="heroStyle" @mouseenter="stopTimer" @mouseleave="startTimer">
      <div class="hero__overlay"></div>

      <div class="hero__content">
        <h1 class="display-5 fw-medium text-white">Cestovanie do Japonska</h1>
        <p class="lead">Vyber si mestá, zostav plán, spočítaj rozpočet.</p>
        <div class="d-flex flex-wrap gap-2">
          <RouterLink to="/destinacie" class="btn btn-japan btn-lg">Pozrieť destinácie</RouterLink>
          <RouterLink to="/plan" class="btn btn-outline-light btn-lg">Začať plán</RouterLink>
        </div>
      </div>

      <button type="button" class="hero__arrow hero__arrow--left" aria-label="Predchádzajúca fotka" @click="go(current - 1)">
        <i class="bi bi-chevron-left"></i>
      </button>
      <button type="button" class="hero__arrow hero__arrow--right" aria-label="Ďalšia fotka" @click="go(current + 1)">
        <i class="bi bi-chevron-right"></i>
      </button>

      <div class="hero__dots">
        <button
          v-for="(slide, index) in heroSlides"
          :key="slide.id"
          type="button"
          class="hero__dot"
          :class="{ active: index === current }"
          :aria-label="`Fotka ${index + 1}`"
          @click="go(index)"
        ></button>
      </div>
    </section>

    <!-- Gyors tények -->
    <section class="row g-3 my-4">
      <div v-for="fact in facts" :key="fact.label" class="col-12 col-md-4 d-flex align-items-center gap-3">
        <i class="bi fs-3 text-danger" :class="fact.icon"></i>
        <div>
          <div class="small text-secondary">{{ fact.label }}</div>
          <div class="fw-medium">{{ fact.value }}</div>
        </div>
      </div>
    </section>

    <!-- Destinácie -->
    <section class="mb-5">
      <div class="d-flex justify-content-between align-items-baseline mb-3">
        <h2 class="h3 mb-0">Vybrané destinácie</h2>
        <RouterLink to="/destinacie">Všetky destinácie</RouterLink>
      </div>

      <div class="row row-cols-1 row-cols-md-3 g-3">
        <div v-for="destination in featured" :key="destination.id" class="col">
          <DestinationCard
            :destination="destination"
            :in-plan="plan.has(destination.id)"
            @toggle-plan="plan.toggle"
          />
        </div>
      </div>
    </section>

    <!-- Fráza dňa a Kedy cestovať -->
    <section class="row g-3 mb-5">
      <div class="col-12 col-md-6">
        <div class="card h-100">
          <div class="card-body d-flex flex-column">
            <h3 class="h5 card-title">Fráza dňa</h3>
            <p class="display-6 fw-medium phrase-japanese mb-1">{{ phrase.japanese }}</p>
            <p class="fs-5 mb-0">{{ phrase.romaji }}</p>
            <p class="text-secondary">{{ phrase.slovak }}</p>
            <button type="button" class="btn btn-ink mt-auto align-self-start" @click="nextPhrase">
              Ďalšia fráza
            </button>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="h5 card-title">Kedy cestovať</h3>

            <div class="d-flex flex-wrap gap-2 mb-3">
              <button
                v-for="season in seasons"
                :key="season.key"
                type="button"
                class="btn btn-ink btn-sm"
                :class="{ active: selectedSeason === season.key }"
                @click="selectedSeason = season.key"
              >
                {{ season.label }}
              </button>
            </div>

            <p class="fw-medium season-months mb-1">{{ currentSeason.months }}</p>
            <p class="mb-2">{{ currentSeason.text }}</p>
            <p class="small text-secondary mb-0">Odporúčané miesta</p>
            <p class="fw-medium mb-0">{{ currentSeason.places }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Galéria -->
    <section class="mb-5">
      <div class="d-flex justify-content-between align-items-baseline mb-3">
        <h2 class="h3 mb-0">Galéria</h2>
        <RouterLink to="/galeria">Zobraziť všetko</RouterLink>
      </div>

      <div class="gallery-grid">
        <GalleryImage
          v-for="(item, index) in featuredGallery"
          :key="item.id"
          :item="item"
          :class="{ 'gallery-grid__big': index === 0 }"
          @open="goToGallery"
        />
      </div>
    </section>

    <!-- Funkciók -->
    <section class="mb-4">
      <h2 class="h3 mb-3">Čo nájdeš na stránke</h2>
      <div class="list-group">
        <RouterLink
          v-for="feature in features"
          :key="feature.to"
          :to="feature.to"
          class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
        >
          <span>
            <span class="fw-medium">{{ feature.title }}</span>
            <span class="text-secondary"> – {{ feature.description }}</span>
          </span>
          <i class="bi bi-arrow-right text-danger"></i>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 400px;
  background-size: cover;
  background-position: center;
  color: #fff;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: rgba(20, 27, 48, 0.55);
}

.hero__content {
  position: relative;
  max-width: 640px;
  padding: 3rem 2rem 4rem;
}

.hero__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.35);
  color: #fff;
}

.hero__arrow--left {
  left: 0.75rem;
}

.hero__arrow--right {
  right: 0.75rem;
}

.hero__dots {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1rem;
  display: flex;
  justify-content: center;
  gap: 0.4rem;
}

.hero__dot {
  width: 24px;
  height: 6px;
  padding: 0;
  border: 0;
  background: rgba(255, 255, 255, 0.45);
}

.hero__dot.active {
  background: #fff;
}

.phrase-japanese,
.season-months {
  color: var(--vermilion);
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 130px;
  gap: 0.5rem;
}

.gallery-grid__big {
  grid-column: span 2;
  grid-row: span 2;
}

@media (min-width: 768px) {
  .gallery-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-rows: 150px;
  }
}
</style>