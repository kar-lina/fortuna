<script setup lang="ts">
import type { HeroSlideItem } from "@/types/home";

defineProps<{
  slide: HeroSlideItem;
}>();
</script>

<template>
  <div :class="[$style.HeroSlide, $style.HeroSlide]">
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
      <div class="container">
        <p :class="$style.title">{{ slide.title }}</p>
        <p :class="$style.text">{{ slide.text }}</p>
      </div>
    </div>
  </div>
</template>

<style module lang="scss">
.HeroSlide {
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
  z-index: 1;
  width: 100%;
  padding: 12rem clamp(2.4rem, 4vw, 5rem) 4rem;
  background: linear-gradient(180deg, transparent, rgb(12 10 8 / 88%));
}

.caption :global(.container) {
  width: 100%;
}

.title {
  max-width: 70%;
  margin: 0;
  font-size: clamp(3rem, 4vw, 5rem);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: #fff;
}

.text {
  max-width: min(60rem, 65%);
  margin: 1.2rem 0 0;
  font-size: 1.7rem;
  line-height: 1.5;
  color: rgb(255 255 255 / 88%);
}

.caption {
  @include respond-to(tablet-medium) {
    padding: 8rem 2.4rem 8rem;
  }
}

.caption {
  @include respond-to(mobile) {
    right: 0;
    bottom: 0;
    left: 0;
    max-width: none;
    padding: 10rem 2rem 8rem;
  }
}

.title {
  @include respond-to(mobile) {
    max-width: 100%;
    font-size: clamp(2.8rem, 8vw, 3.4rem);
  }
}

.text {
  @include respond-to(mobile) {
    max-width: 100%;
    font-size: 1.6rem;
  }
}
</style>
