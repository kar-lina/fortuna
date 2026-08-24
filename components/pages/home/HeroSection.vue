<script setup lang="ts">
// #region Imports
// Types
import type { HeroContent } from "@/types/home";
// Components
import HeroBody from "@/components/hero/HeroBody.vue";
import HeroSlide from "@/components/hero/HeroSlide.vue";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/vue";
// #endregion

// #region Props
defineProps<{
  content: HeroContent;
}>();
// #endregion

// #region Hero slider
const swiperModules = [Autoplay, Navigation, Pagination];

const heroAutoplay = ref<
  | false
  | {
      delay: number;
      disableOnInteraction: boolean;
      pauseOnMouseEnter: boolean;
    }
>(false);

const heroSpeed = ref(560);

onMounted(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  heroSpeed.value = reducedMotion ? 0 : 560;
  if (!reducedMotion) {
    heroAutoplay.value = {
      delay: 5500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    };
  }
});
// #endregion
</script>

<template>
  <section :class="$style.hero">
    <div
      :class="$style.imageWrapper"
      role="region"
      aria-roledescription="карусель"
      aria-label="Главные преимущества студии"
    >
      <div :class="$style.sliderViewport">
        <Swiper
          :class="$style.heroSwiper"
          :modules="swiperModules"
          :slides-per-view="1"
          :loop="true"
          :speed="heroSpeed"
          :autoplay="heroAutoplay"
          navigation
          :pagination="{ clickable: true }"
        >
          <SwiperSlide
            v-for="slide in content.slides"
            :key="slide.id"
          >
            <HeroSlide :slide="slide" />
          </SwiperSlide>
        </Swiper>
      </div>

    </div>

    <div :class="['container', $style.heroText]">
      <p :class="$style.eyebrow">{{ content.eyebrow }}</p>
      <h1 :class="$style.title" v-html="content.description" />
      <p :class="$style.description" v-html="content.description_2" />
    </div>

    <HeroBody
      :primary-action="content.primaryAction"
      :secondary-action="content.secondaryAction"
      :stats="content.stats"
      :visual-cards="content.visualCards"
    />
  </section>
</template>

<style module lang="scss">
.hero {
  position: relative;
  padding: 0 0 15.36rem;
}

.imageWrapper {
  position: relative;
  overflow: hidden;
  width: 100vw;
  height: 100svh;
  min-height: 64rem;
}

.sliderViewport {
  position: absolute;
  inset: 0;
}

.heroSwiper {
  position: absolute;
  overflow: hidden;
  width: 100%;
  max-width: 100vw;
  height: 100%;
  inset: 0;

  :global(.swiper-slide) {
    position: relative;
    max-width: 100vw;
    height: 100%;
  }

  :global(.swiper-pagination) {
    bottom: 2.4rem;
    display: flex;
    justify-content: center;
    gap: 1rem;
  }

  :global(.swiper-pagination-bullet) {
    width: 1rem;
    height: 1rem;
    margin: 0;
    border-radius: 50%;
    border: .1rem solid rgb(255 255 255 / 45%);
    background: rgb(255 255 255 / 15%);
    opacity: 1;
    transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
  }

  :global(.swiper-pagination-bullet:hover) {
    background: rgb(255 255 255 / 35%);
  }

  :global(.swiper-pagination-bullet-active) {
    border-color: $color-accent;
    background: $color-accent;
    transform: scale(1.15);
  }

  :global(.swiper-button-prev),
  :global(.swiper-button-next) {
    width: 4.4rem;
    height: 4.4rem;
    margin-top: 0;
    padding: 1rem;
    border-radius: 50%;
    border: .1rem solid rgb(255 255 255 / 35%);
    background: rgb(8 6 5 / 45%);
    color: #fff;
    transition: background 0.2s ease, border-color 0.2s ease;
    backdrop-filter: blur(0.8rem);
  }

  :global(.swiper-button-prev:hover),
  :global(.swiper-button-next:hover) {
    border-color: rgb(255 255 255 / 55%);
    background: rgb(8 6 5 / 65%);
  }

  :global(.swiper-button-prev:after),
  :global(.swiper-button-next:after) {
    font-size: 2rem;
    font-weight: 700;
  }

  :global(.swiper-button-prev) {
    left: 2.4rem;
  }

  :global(.swiper-button-next) {
    right: 2.4rem;
  }
}

.heroText {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(26rem, .85fr);
  margin-top: 3.2rem;
  padding: clamp(2.4rem, 4vw, 4.8rem);
  border-radius: 3.6rem;
  border: .1rem solid rgba($color-text, .08);
  background:
    radial-gradient(circle at 100% 0, rgba($color-accent, .2), transparent 35%),
    rgb(255 252 248 / 88%);
  gap: 1.6rem 5.6rem;
}

.eyebrow {
  grid-column: 1 / -1;
  margin: 0;
  text-transform: uppercase;

  @include text(l3);

  letter-spacing: 0.18em;
  color: $color-muted;
}

.title {
  margin: 0;

  @include text(h3);

  color: $color-text;
}

.description {
  align-self: end;
  margin: 0;

  @include text(p1);

  color: rgba($color-text, .76);
}

@include respond-to(tablet-medium) {
  .imageWrapper {
    height: calc(100vh - 8rem);
  }

  .heroText {
    grid-template-columns: 1fr;
    gap: 1.6rem;
  }
}

@include respond-to(mobile) {
  .hero {
    padding-bottom: 7.2rem;
  }

  .imageWrapper {
    height: auto;
    min-height: calc(100vh - 6.4rem);
  }

  .heroSwiper :global(.swiper-pagination) {
    bottom: 1.2rem;
  }

  .heroSwiper :global(.swiper-button-prev),
  .heroSwiper :global(.swiper-button-next) {
    width: 4rem;
    height: 4rem;
  }

  .heroSwiper :global(.swiper-button-prev:after),
  .heroSwiper :global(.swiper-button-next:after) {
    font-size: 1.6rem;
  }

  .heroSwiper :global(.swiper-button-prev) {
    left: 0.8rem;
  }

  .heroSwiper :global(.swiper-button-next) {
    right: 0.8rem;
  }

  .heroText {
    margin-top: 1.6rem;
    padding: 2.4rem;
    border-radius: 2.2rem;
    gap: 1.2rem;
  }

  .eyebrow {
    @include text(l4);
  }

  .title {
    margin-top: 1.8rem;

    @include text(h4);
  }

  .description {
    margin-top: 1.6rem;

    @include text(p3);
  }
}
</style>
