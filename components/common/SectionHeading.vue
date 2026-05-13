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
  gap: 1.6rem;
}

.label {
  margin: 0;
  text-transform: uppercase;

  @include text(l3);

  letter-spacing: 0.18em;
}

.title {
  max-width: 72rem;
  margin: 0;

  @include text(h2);

  letter-spacing: -0.04em;
}

.description {
  max-width: 74rem;
  margin: 0;

  @include text(p2);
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
  color: rgb(255 245 236 / 72%);
}

.light .description {
  color: rgb(255 250 246 / 78%);
}
</style>
