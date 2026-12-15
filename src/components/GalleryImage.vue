<script setup lang="ts">
import { computed } from 'vue'
import { getImage, type GalleryItem } from '../data/content'

const props = defineProps<{ item: GalleryItem }>()

const emit = defineEmits<{
  open: [id: string]
}>()

const imageUrl = computed(() => getImage(props.item.image))
</script>

<template>
  <button
    type="button"
    class="gallery-tile"
    :style="imageUrl ? undefined : { backgroundColor: item.color }"
    :aria-label="item.title"
    @click="emit('open', item.id)"
  >
    <img v-if="imageUrl" :src="imageUrl" :alt="item.title" />
    <span class="gallery-tile__caption">{{ item.title }}</span>
  </button>
</template>

<style scoped>
.gallery-tile {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 0.5rem;
  overflow: hidden;
  cursor: pointer;
}

.gallery-tile img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-tile__caption {
  position: absolute;
  left: 0.6rem;
  bottom: 0.5rem;
  color: #fff;
  font-size: 0.85rem;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
}
</style>