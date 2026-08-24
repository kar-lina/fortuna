<script setup lang="ts">
import type { HeroSlideItem } from "@/types/home";

defineProps<{
  slide: HeroSlideItem;
}>();
</script>

<template>
  <div :class="$style.HeroSlide">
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
  padding: 0 2.4rem 4.8rem;
  background: linear-gradient(180deg, transparent 35%, rgb(12 10 8 / 78%) 100%);
}

.title {
  margin-bottom: 4rem;
  letter-spacing: -0.02em;
  color: #fff;

  @include text(h2);
}

.text {
  margin: 1.2rem 0 0;

  @include text(h4);

  color: rgb(255 255 255 / 88%);
}

@include respond-to(tablet-medium) {
  .caption {
    padding: 2.4rem 2.4rem 7.2rem;
  }
}

@include respond-to(mobile) {
  .caption {
    right: 0;
    bottom: 0;
    left: 0;
    max-width: none;
    padding: 2rem .8rem 5.6rem;
  }

  .title {
    @include text(h5);

    margin-bottom: 1.2rem;
  }

  .text {
    @include text(p3);
  }
}
</style>
