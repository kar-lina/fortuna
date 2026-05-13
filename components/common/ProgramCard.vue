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
  gap: 1.4rem;
  padding: 2.4rem;
  border-radius: 2.4rem;
  border: .1rem solid rgba($color-text, 0.08);
}

.category {
  background:
    linear-gradient(180deg, rgb(255 255 255 / 92%), rgb(255 247 240 / 94%));
}

.featured {
  background: rgb(24 24 24 / 96%);
  color: $color-surface;
}

.eyebrow {
  margin: 0;
  text-transform: uppercase;

  @include text(l4);

  letter-spacing: 0.16em;
  color: $color-muted;
}

.featured .eyebrow {
  color: rgb(255 250 246 / 68%);
}

.title {
  margin: 0;

  @include text(h4);
}

.description {
  margin: 0;

  @include text(p2);

  color: rgba($color-text, 0.76);
}

.featured .description {
  color: rgb(255 250 246 / 78%);
}

.list {
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.list li {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: rgba($color-text, 0.84);
}

.list li:before {
  content: "";
  width: .7rem;
  height: .7rem;
  border-radius: 50%;
  background: $color-accent;
}
</style>
