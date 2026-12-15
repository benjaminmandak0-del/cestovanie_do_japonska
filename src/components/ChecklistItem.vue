<script setup lang="ts">
defineProps<{
  label: string
}>()

const emit = defineEmits<{
  remove: []
}>()

const done = defineModel<boolean>('done', { required: true })
</script>

<template>
  <li class="list-group-item d-flex align-items-center gap-2">
    <label class="d-flex align-items-center gap-2 flex-grow-1 mb-0 item-label">
      <input v-model="done" type="checkbox" class="form-check-input mt-0" />
      <span :class="{ 'text-decoration-line-through text-secondary': done }">{{ label }}</span>
    </label>
    <button
      type="button"
      class="btn btn-outline-danger btn-sm"
      :aria-label="`Odstrániť ${label}`"
      @click="emit('remove')"
    >
      <i class="bi bi-trash"></i>
    </button>
  </li>
</template>

<style scoped>
.item-label {
  cursor: pointer;
}
</style>