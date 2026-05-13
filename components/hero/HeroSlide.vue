<script setup lang="ts">
import type { HeroSlideItem } from "@/types/home";

defineProps<{
  slide: HeroSlideItem;
}>();
</script>

<template>
  <div :class="$style.root">
    <img
      :src="slide.imageSrc"
      :alt="slide.title"
      :class="$style.image"
      width="1920"
      height="1080"
      loading="eager"
      decoding="async"
    >
    <div :class="$style.overlay" aria-hidden="true" />
    <div :class="$style.caption">
      <p :class="$style.title">{{ slide.title }}</p>
      <p :class="$style.text">{{ slide.text }}</p>
    </div>
  </div>
</template>

<style module lang="scss">
.root {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
}

.image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    rgb(12 10 8 / 55%) 0%,
    rgb(12 10 8 / 18%) 42%,
    rgb(12 10 8 / 35%) 100%
  );
  pointer-events: none;
}

.caption {
  position: absolute;
  bottom: 0;
  left: 0;

  // left: 4.8rem;
  z-index: 1;
  width: 100%;
  margin: 0 auto;
  padding: 2.4rem 20rem 8rem;

  // border-radius: 2.4rem;
  background: linear-gradient(180deg, transparent 35%, rgb(12 10 8 / 78%) 100%);
  text-align: center;

  // backdrop-filter: blur(1.2rem);
}

.title {
  margin: 0;
  letter-spacing: -0.02em;
  color: #fff;

  @include text(h4);
}

.text {
  margin: 1.2rem 0 0;

  @include text(p1);

  color: rgb(255 255 255 / 88%);
}

@include respond-to(mobile) {
  .caption {
    right: 1.6rem;
    bottom: 8.8rem;
    left: 1.6rem;
    max-width: none;
    padding: 1.6rem 1.8rem;
  }
}
</style>
