<script setup lang="ts">
// #region Imports
import type { FeaturedProgram, ProgramCategory } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: ProgramCategory | FeaturedProgram;
  variant: "category" | "featured";
}>();
// #endregion
</script>

<template>
  <article :class="[$style.card, variant === 'featured' ? $style.featured : $style.category]">
    <template v-if="variant === 'category'">
      <p :class="$style.eyebrow">{{ (content as ProgramCategory).caption }}</p>
      <h3 :class="$style.title">{{ content.title }}</h3>
      <p :class="$style.description">{{ (content as ProgramCategory).accent }}</p>
      <ul :class="$style.list">
        <li v-for="item in (content as ProgramCategory).directions" :key="item">{{ item }}</li>
      </ul>
    </template>

    <template v-else>
      <p :class="$style.eyebrow">{{ (content as FeaturedProgram).note }}</p>
      <h3 :class="$style.title">{{ content.title }}</h3>
      <p :class="$style.description">{{ (content as FeaturedProgram).description }}</p>
    </template>
  </article>
</template>

<style module lang="scss">
.card {
  display: grid;
  gap: 14px;
  padding: 24px;
  border-radius: 24px;
  border: 1px solid rgba($color-text, 0.08);
}

.category {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 247, 240, 0.94));
}

.featured {
  background: rgba(24, 24, 24, 0.96);
  color: $color-surface;
}

.eyebrow {
  margin: 0;
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: $color-muted;
}

.featured .eyebrow {
  color: rgba(255, 250, 246, 0.68);
}

.title {
  margin: 0;
  font-size: 1.35rem;
  line-height: 1.08;
}

.description {
  margin: 0;
  line-height: 1.65;
  color: rgba($color-text, 0.76);
}

.featured .description {
  color: rgba(255, 250, 246, 0.78);
}

.list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.list li {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba($color-text, 0.84);
}

.list li::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: $color-accent;
}
</style>
