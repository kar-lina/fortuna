<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import type { OfferItem } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: OfferItem;
}>();
// #endregion
</script>

<template>
  <article :class="$style.card">
    <p :class="$style.meta">{{ content.meta }}</p>
    <h3 :class="$style.title">{{ content.title }}</h3>
    <p :class="$style.text">{{ content.text }}</p>
    <ActionLink :action="content.action" />
  </article>
</template>

<style module lang="scss">
.card {
  display: grid;
  gap: 14px;
  padding: 24px;
  min-height: 100%;
  border-radius: 24px;
  background:
    radial-gradient(circle at top right, rgba($color-accent, 0.22), transparent 40%),
    rgba(255, 252, 248, 0.94);
  border: 1px solid rgba($color-text, 0.08);
}

.meta,
.title,
.text {
  margin: 0;
}

.meta {
  color: $color-muted;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.title {
  font-size: 1.35rem;
}

.text {
  color: rgba($color-text, 0.78);
  line-height: 1.65;
}
</style>
