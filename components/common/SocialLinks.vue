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
  gap: 10px;
}

.link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba($color-text, 0.12);
  background: rgba(255, 255, 255, 0.68);
  color: $color-text;
  text-decoration: none;
  backdrop-filter: blur(14px);
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    background-color 180ms ease;
}

.link:hover {
  transform: translateY(-2px);
  border-color: rgba($color-accent, 0.42);
}

.short {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.inverted {
  border-color: rgba(255, 250, 246, 0.16);
  background: rgba(255, 250, 246, 0.08);
  color: $color-surface;
}
</style>
