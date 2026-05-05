<script setup lang="ts">
// #region Props
defineProps<{
  label: string;
  title: string;
  description: string;
  tone?: "dark" | "light";
}>();
// #endregion
</script>

<template>
  <header :class="[$style.header, tone === 'light' ? $style.light : $style.dark]">
    <p :class="$style.label">{{ label }}</p>
    <h2 :class="$style.title">{{ title }}</h2>
    <p :class="$style.description">{{ description }}</p>
  </header>
</template>

<style module lang="scss">
.header {
  display: grid;
  gap: 16px;
}

.label {
  margin: 0;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
}

.title {
  max-width: 720px;
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 0.98;
  letter-spacing: -0.04em;
}

.description {
  max-width: 740px;
  margin: 0;
  font-size: 1.02rem;
  line-height: 1.7;
}

.dark {
  color: $color-text;
}

.dark .label {
  color: $color-muted;
}

.dark .description {
  color: rgba($color-text, 0.78);
}

.light {
  color: $color-surface;
}

.light .label {
  color: rgba(255, 245, 236, 0.72);
}

.light .description {
  color: rgba(255, 250, 246, 0.78);
}
</style>
