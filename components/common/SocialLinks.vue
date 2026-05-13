<script setup lang="ts">
// #region Imports
import type { SocialLink } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  items: SocialLink[];
  inverted?: boolean;
}>();
// #endregion
</script>

<template>
  <div :class="$style.list">
    <a
      v-for="item in items"
      :key="item.label"
      :href="item.href"
      :class="[$style.link, inverted ? $style.inverted : null]"
      target="_blank"
      rel="noreferrer"
      :aria-label="item.label"
    >
      <span :class="$style.short">{{ item.shortLabel }}</span>
    </a>
  </div>
</template>

<style module lang="scss">
.list {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 4.2rem;
  height: 4.2rem;
  border-radius: 50%;
  border: .1rem solid rgba($color-text, 0.12);
  background: rgba($color-accent, 0.6);
  text-decoration: none;
  color: $color-text;
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    background-color 180ms ease;
  backdrop-filter: blur(1.4rem);
}

.link:hover {
  border-color: rgba($color-accent, 0.42);
  transform: translateY(-.2rem);
}

.short {
  @include text(l4-regular);

  letter-spacing: 0.08em;
}

.inverted {
  border-color: rgb(255 250 246 / 16%);
  background: rgb(255 250 246 / 8%);
  color: $color-surface;
}
</style>
