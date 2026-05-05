<script setup lang="ts">
// #region Imports
import type { ContactCardContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  items: ContactCardContent[];
}>();
// #endregion
</script>

<template>
  <div :class="$style.grid">
    <article v-for="item in items" :key="item.title" :class="$style.card">
      <h3 :class="$style.title">{{ item.title }}</h3>
      <ul :class="$style.list">
        <li v-for="line in item.lines" :key="line">{{ line }}</li>
      </ul>
    </article>
  </div>
</template>

<style module lang="scss">
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.card {
  padding: 22px;
  border: 1px solid rgba(255, 250, 246, 0.12);
  border-radius: 24px;
  background: rgba(255, 250, 246, 0.06);
}

.title {
  margin: 0 0 14px;
  color: $color-surface;
  font-size: 1.1rem;
}

.list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: rgba(255, 250, 246, 0.78);
  line-height: 1.55;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
