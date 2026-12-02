<script setup lang="ts">
// #region Imports
import type { FeaturedProgram, ProgramCategory } from "@/types/home";
// #endregion

// #region Props
const props = defineProps<{
  content: ProgramCategory | FeaturedProgram;
  variant: "category" | "featured";
}>();
// #endregion

// #region Computed
const category = computed(() =>
  props.variant === "category" ? (props.content as ProgramCategory) : null
);

const featured = computed(() =>
  props.variant === "featured" ? (props.content as FeaturedProgram) : null
);
// #endregion
</script>

<template>
  <article :class="[$style.ProgramCard, [$style.card, variant === 'featured' ? $style.featured : $style.category]]">
    <template v-if="category">
      <div :class="$style.imageWrap">
        <img
          :src="category.imageSrc"
          :alt="category.title"
          :class="$style.image"
          loading="lazy"
          decoding="async"
        >
      </div>
      <div :class="$style.categoryBody">
        <p :class="$style.eyebrow">{{ category.caption }}</p>
        <h3 :class="$style.title">{{ category.title }}</h3>
        <p :class="$style.description">{{ category.accent }}</p>
        <ul :class="$style.list">
          <li v-for="item in category.directions" :key="item">{{ item }}</li>
        </ul>
      </div>
    </template>

    <template v-else-if="featured">
      <div :class="$style.imageWrap">
        <img
          :src="featured.imageSrc"
          :alt="featured.title"
          :class="$style.image"
          width="800"
          height="500"
          loading="lazy"
          decoding="async"
        >
      </div>
      <div :class="$style.featuredBody">
        <p :class="$style.eyebrow">{{ featured.note }}</p>
        <h3 :class="$style.title">{{ featured.title }}</h3>
        <p :class="$style.description">{{ featured.description }}</p>
      </div>
    </template>
  </article>
</template>

<style module lang="scss">
.ProgramCard {
  --component-root: 1;
}

.card {
  overflow: hidden;
  display: grid;
  border-radius: .8rem;
  border: .1rem solid rgba($color-text, 0.08);
}

.category {
  gap: 0;
  padding: 0;
  background: linear-gradient(180deg, rgb(255 255 255 / 92%), rgb(255 247 240 / 94%));
}

.featured {
  gap: 0;
  padding: 0;
  background: rgb(24 24 24 / 96%);
  color: $color-surface;
}

.imageWrap {
  position: relative;
  overflow: hidden;
  height: 25rem;
  background: rgba($color-text, 0.06);
}

.featured .imageWrap {
  background: rgb(255 255 255 / 8%);
}

.image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform .7s cubic-bezier(.22, 1, .36, 1);
}

.card:hover .image {
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    transform: scale(1.06);
  }
}

.image {
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.categoryBody,
.featuredBody {
  display: grid;
  gap: 1.4rem;
  padding: 2.4rem;
}

.eyebrow {
  margin: 0;
  text-transform: uppercase;

  @include text(l3);

  letter-spacing: 0.16em;
  color: $color-muted;
}

.featured .eyebrow {
  color: rgb(255 250 246 / 68%);
}

.title {
  margin: 0;

  @include text(h3);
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

  @include text(p2);
}

.list li:before {
  content: "";
  flex-shrink: 0;
  width: .7rem;
  height: .7rem;
  border-radius: 50%;
  background: $color-accent;
}

.card {
  @include respond-to(mobile) {
    border-radius: .8rem;
  }
}

.imageWrap {
  @include respond-to(mobile) {
    height: 20rem;
  }
}

.categoryBody,
  .featuredBody {
  @include respond-to(mobile) {
    padding: 2rem;
    gap: 1.2rem;
  }
}

.eyebrow {
  @include respond-to(mobile) {
    @include text(l4);

    letter-spacing: 0.12em;
  }
}

.title {
  @include respond-to(mobile) {
    @include text(h4);
  }
}

.description,
  .list li {
  @include respond-to(mobile) {
    @include text(p3);
  }
}
</style>
