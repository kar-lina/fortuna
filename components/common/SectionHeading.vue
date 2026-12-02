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
  <header :class="[$style.SectionHeading, [$style.header, tone === 'light' ? $style.light : $style.dark]]">
    <p :class="$style.label">{{ label }}</p>
    <h2 :class="$style.title">{{ title }}</h2>
    <p :class="$style.description">{{ description }}</p>
  </header>
</template>

<style module lang="scss">
.SectionHeading {
  --component-root: 1;
}

.header {
  display: grid;
  gap: 1.6rem;
}

.label {
  margin: 0;
  text-transform: uppercase;
  font-weight: 500;
  letter-spacing: 0.18em;

  @include text(l2);
}

.title {
  max-width: 72rem;
  margin: 0;
  line-height: 1.05;
  letter-spacing: -0.055em;

  @include text(h1);
}

.description {
  max-width: 74rem;
  margin: 0;

  @include text(p1);
}

.dark {
  color: $color-text;
}

.dark .label {
  color: $color-accent-dark;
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

.title {
  @include respond-to(tablet-medium) {
    max-width: 64rem;

    @include text(h2);
  }
}

.description {
  @include respond-to(tablet-medium) {
    @include text(p2);
  }
}

.header {
  @include respond-to(mobile) {
    gap: 1.2rem;
  }
}

.label {
  @include respond-to(mobile) {
    @include text(l4);

    letter-spacing: 0.14em;
  }
}

.title {
  @include respond-to(mobile) {
    font-size: clamp(2.8rem, 8vw, 3.4rem);
    font-weight: 400;
    line-height: 1.1;
  }
}

.description {
  @include respond-to(mobile) {
    font-size: 1.6rem;
    line-height: 1.55;
  }
}
</style>
