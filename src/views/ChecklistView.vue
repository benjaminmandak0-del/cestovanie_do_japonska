<script setup lang="ts">
import { computed, ref } from 'vue'
import ChecklistItem from '../components/ChecklistItem.vue'
import { checklistCategories, useChecklistStore } from '../stores/checklist'

type Filter = 'all' | 'open' | 'done'

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Všetko' },
  { key: 'open', label: 'Zostáva' },
  { key: 'done', label: 'Hotové' },
]

const checklist = useChecklistStore()
const activeFilter = ref<Filter>('all')

const groups = computed(() =>
  checklistCategories
    .map((category) => ({
      category,
      items: checklist.items.filter((item) => {
        if (item.category !== category) return false
        if (activeFilter.value === 'open') return !item.done
        if (activeFilter.value === 'done') return item.done
        return true
      }),
    }))
    .filter((group) => group.items.length > 0),
)

const newLabel = ref('')
const newCategory = ref(checklistCategories[0] ?? '')

function addItem() {
  const label = newLabel.value.trim()
  if (!label) return
  checklist.add(label, newCategory.value)
  newLabel.value = ''
}

function resetAll() {
  if (window.confirm('Naozaj chceš obnoviť pôvodný zoznam? Vlastné položky sa stratia.')) {
    checklist.resetAll()
  }
}
</script>

<template>
  <section>
    <h1>Checklist</h1>

    <div class="card mb-4">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-baseline mb-2">
          <span class="fw-medium">Hotovo {{ checklist.doneCount }} z {{ checklist.total }}</span>
          <span class="percent fw-medium">{{ checklist.percent }} %</span>
        </div>
        <div
          class="progress"
          role="progressbar"
          aria-label="Priebeh balenia"
          :aria-valuenow="checklist.percent"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div class="progress-bar progress-fill" :style="{ width: checklist.percent + '%' }"></div>
        </div>
      </div>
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

    <div v-for="group in groups" :key="group.category" class="mb-4">
      <h2 class="h5">{{ group.category }}</h2>
      <ul class="list-group">
        <ChecklistItem
          v-for="item in group.items"
          :key="item.id"
          v-model:done="item.done"
          :label="item.label"
          @remove="checklist.remove(item.id)"
        />
      </ul>
    </div>

    <p v-if="groups.length === 0" class="text-secondary">V tomto filtri nie sú žiadne položky.</p>

    <div class="card mb-4">
      <div class="card-body">
        <h2 class="h5">Pridať vlastnú položku</h2>
        <div class="row g-2">
          <div class="col-12 col-md-5">
            <input
              v-model="newLabel"
              type="text"
              class="form-control"
              placeholder="Napr. Cestovný vankúš"
              aria-label="Názov položky"
              maxlength="80"
              @keyup.enter="addItem"
            />
          </div>
          <div class="col-8 col-md-4">
            <select v-model="newCategory" class="form-select" aria-label="Kategória">
              <option v-for="category in checklistCategories" :key="category" :value="category">
                {{ category }}
              </option>
            </select>
          </div>
          <div class="col-4 col-md-3">
            <button type="button" class="btn btn-japan w-100" @click="addItem">Pridať</button>
          </div>
        </div>
      </div>
    </div>

    <div class="d-flex flex-wrap gap-2">
      <button type="button" class="btn btn-outline-secondary btn-sm" @click="checklist.uncheckAll">
        Odškrtnúť všetko
      </button>
      <button type="button" class="btn btn-outline-secondary btn-sm" @click="resetAll">
        Obnoviť pôvodný zoznam
      </button>
    </div>
  </section>
</template>

<style scoped>
.percent {
  color: var(--vermilion);
}

.progress-fill {
  background-color: var(--vermilion);
}
</style>