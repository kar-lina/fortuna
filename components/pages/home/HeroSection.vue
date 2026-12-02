<script setup lang="ts">
// #region Imports
// Types
import type { HeroContent } from "@/types/home";
// Components
import HeroBody from "@/components/hero/HeroBody.vue";
import HeroSlide from "@/components/hero/HeroSlide.vue";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/vue";
// #endregion

// #region Props
defineProps<{
  content: HeroContent;
}>();
// #endregion

// #region Hero slider
const swiperModules = [Autoplay, EffectFade];
const slider = shallowRef<SwiperInstance>();
const activeSlide = ref(0);

const heroAutoplay = ref<
  | false
  | {
      delay: number;
      disableOnInteraction: boolean;
      pauseOnMouseEnter: boolean;
    }
>(false);

const heroSpeed = ref(560);
const storyElement = ref<HTMLElement | null>(null);
const storyVisible = ref(false);
let storyObserver: IntersectionObserver | undefined;

onMounted(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    storyVisible.value = true;
  } else {
    storyObserver = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        storyVisible.value = true;
        storyObserver?.disconnect();
      }
    }, { threshold: 0.15 });
    if (storyElement.value) storyObserver.observe(storyElement.value);
  }
  heroSpeed.value = reducedMotion ? 0 : 560;
  if (!reducedMotion) {
    heroAutoplay.value = {
      delay: 5500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    };
  }
});
onBeforeUnmount(() => storyObserver?.disconnect());
// #endregion
</script>

<template>
  <section :class="[$style.HeroSection, $style.hero]">
    <div :class="['container', $style.intro]">
      <div :class="$style.introCopy">
        <p :class="$style.kicker">{{ content.eyebrow }}</p>
        <h1 :class="$style.headline"><span :class="$style.headlineLine">Танец начинается</span> <em :class="$style.headlineLine">с&nbsp;тебя.</em></h1>
        <p :class="$style.lead">Студия танца «Фортуна» — пространство движения, уверенности и новых открытий.</p>
        <a :class="$style.introLink" href="#programs">Выбрать направление <span>↗</span></a>
      </div>
      <div :class="$style.introSide"><span>FORTUNA<br>DANCE STUDIO</span><strong>Двигайся<br>в своём ритме.</strong></div>
    </div>
    <div :class="$style.ticker" aria-hidden="true">
      <div :class="$style.tickerTrack">
        <span v-for="n in 2" :key="n">ДВИЖЕНИЕ <b>✳</b> МУЗЫКА <b>✳</b> ЭМОЦИИ <b>✳</b> ТАНЕЦ <b>✳</b> </span>
      </div>
    </div>
    <div
      :class="['container', $style.imageWrapper]"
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
          effect="fade"
          :fade-effect="{ crossFade: true }"
          @swiper="slider = $event"
          @slide-change="activeSlide = $event.realIndex"
        >
          <SwiperSlide
            v-for="slide in content.slides"
            :key="slide.id"
          >
            <HeroSlide :slide="slide" />
          </SwiperSlide>
        </Swiper>
      </div>
      <div :class="$style.sliderControls">
        <span :class="$style.slideCount">{{ String(activeSlide + 1).padStart(2, '0') }} <span>/ {{ String(content.slides.length).padStart(2, '0') }}</span></span>
        <div :class="$style.controlButtons">
          <button type="button" aria-label="Предыдущий слайд" @click="slider?.slidePrev()">←</button>
          <button type="button" aria-label="Следующий слайд" @click="slider?.slideNext()">→</button>
        </div>
      </div>
    </div>

    <div ref="storyElement" :class="['container', $style.heroText, storyVisible ? $style.storyVisible : null]">
      <div :class="$style.storyHeading">
        <p :class="$style.eyebrow"><span /> Наша история</p>
        <h2 :class="$style.title">Больше, чем <em>просто танец.</em></h2>
        <p :class="$style.storyLead">«Фортуна» — место, где зажигаются танцевальные звёзды.</p>
      </div>
      <div :class="$style.storyDetails">
        <div :class="$style.storyYears"><strong>10<span>+</span></strong><p>лет вместе<br>в ритме танца</p></div>
        <p :class="$style.description" v-html="content.description_2" />
      </div>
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
.HeroSection {
  --component-root: 1;
}

.intro {
  display: grid;
  grid-template-columns: 1.15fr .85fr;
  min-height: 56rem;
  padding: 3rem 0;
  gap: 3rem;
}

.introCopy {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  flex-direction: column;
}

.kicker {
  margin: 0 0 2.5rem;
  text-transform: uppercase;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: .16em;
  color: $color-accent-dark;
}

.headline {
  margin: 0;
  font-size: clamp(5rem, 7vw, 9.6rem);
  font-weight: 300;
  line-height: .99;
  letter-spacing: -.045em;
}

.headline em {
  font-style: normal;
  color: $color-accent;
}

.headlineLine {
  display: block;
}

.lead {
  max-width: 46rem;
  margin: 3rem 0;
  font-size: 1.9rem;
  line-height: 1.55;
  color: rgba($color-text, .72);
}

.introLink {
  display: inline-flex;
  align-items: center;
  padding: 1.7rem 2.4rem;
  border-radius: .8rem;
  background: $color-text;
  text-decoration: none;
  color: white;
  transition: background .2s;
  gap: 4rem;
}

.introLink:hover {
  background: $color-accent-dark;
}

.introLink span {
  display: inline-block;
  transition: transform .25s ease;
}

.introLink:hover span {
  @media (hover: hover) {
    transform: translate(3px, -3px);
  }
}

.introSide {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 48rem;
  padding: 3rem;
  border-radius: 2rem 9rem 2rem 2rem;
  background: linear-gradient(180deg, rgb(0 0 0 / 15%), rgb(0 0 0 / 65%)), url('/img/hero.jpg') center / cover;
  color: #fff;
  animation: rise 1s .15s both;
}

.introSide span {
  font-size: 1.2rem;
  letter-spacing: .18em;
}

.introSide strong {
  font-size: clamp(2.8rem, 3vw, 4.4rem);
  font-weight: 500;
  line-height: 1.08;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(2rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.ticker {
  overflow: hidden;
  margin: 0 0 clamp(2.4rem, 4vw, 4rem);
  padding: 1.6rem 0;
  background: $color-accent-dark;
  color: #fff;
}

.tickerTrack {
  display: flex;
  width: max-content;
  animation: ticker-scroll 28s linear infinite;
}

.tickerTrack span {
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex: 0 0 auto;
  min-width: 100vw;
  gap: 1.8rem;
  padding: 0 1.8rem;
  white-space: nowrap;
  font-size: clamp(1.3rem, 1.5vw, 1.7rem);
  font-weight: 500;
  letter-spacing: .12em;
}

.tickerTrack b {
  padding: 0 1.8rem;
  color: #a4d5ce;
}

@keyframes ticker-scroll {
  to {
    transform: translateX(-50%);
  }
}

.kicker {
  @media (prefers-reduced-motion: no-preference) {
    animation: rise .65s both;
  }
}

.headlineLine {
  @media (prefers-reduced-motion: no-preference) {
    animation: rise .8s .12s both;
  }
}

.headlineLine + .headlineLine {
  @media (prefers-reduced-motion: no-preference) {
    animation-delay: .24s;
  }
}

.lead, .introLink {
  @media (prefers-reduced-motion: no-preference) {
    animation: rise .8s .35s both;
  }
}

.intro {
  @include respond-to(tablet-medium) {
    grid-template-columns: 1fr;
  }
}

.introCopy {
  @include respond-to(tablet-medium) {
    padding: 3rem 0;
  }
}

.introSide {
  @include respond-to(tablet-medium) {
    min-height: 42rem;
  }
}

.intro {
  @include respond-to(mobile) {
    gap: .8rem;
    padding: 1.2rem 0 2rem;
  }
}

.introCopy {
  @include respond-to(mobile) {
    padding: 1.6rem 0;
  }
}

.kicker {
  @include respond-to(mobile) {
    margin-bottom: 1.6rem;
  }
}

.headline {
  @include respond-to(mobile) {
    font-size: clamp(4.2rem, 10.5vw, 6.5rem);
  }
}

.lead {
  @include respond-to(mobile) {
    margin: 1.8rem 0;
    font-size: 1.6rem;
  }
}

.introSide {
  @include respond-to(mobile) {
    min-height: 28rem;
    padding: 2rem;
    border-radius: 1.6rem 6rem 1.6rem 1.6rem;
  }
}

.introSide, .tickerTrack {
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
}

.introLink span {
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.hero {
  position: relative;
  padding: 0 0 15.36rem;
}

.imageWrapper {
  position: relative;
  overflow: hidden;
  height: clamp(42rem, 65svh, 68rem);
  min-height: 0;
  border-radius: 1.6rem;
  background: #102d2b;
}

.sliderControls {
  position: absolute;
  right: clamp(2rem, 4vw, 4rem);
  bottom: clamp(2rem, 4vw, 4rem);
  z-index: 3;
  display: flex;
  align-items: center;
  color: white;
  gap: 2rem;
}

.slideCount {
  font-size: 1.4rem;
  letter-spacing: .08em;
}

.slideCount span {
  color: rgb(255 255 255 / 55%);
}

.controlButtons {
  display: flex;
  gap: .6rem;
}

.controlButtons button {
  display: grid;
  width: 4.4rem;
  height: 4.4rem;
  border-radius: .8rem;
  border: 1px solid rgb(255 255 255 / 45%);
  background: rgb(0 0 0 / 25%);
  font-size: 2rem;
  color: white;
  transition: background .2s;
  cursor: pointer;
  place-items: center;
}

.controlButtons button:hover {
  background: $color-accent-dark;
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
  align-items: center;
  margin-top: clamp(4rem, 5vw, 6.4rem);
  padding: 0 0 1rem;
  gap: 2rem clamp(3rem, 5vw, 7rem);
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0 0 1.6rem;
  text-transform: uppercase;

  @include text(l3);

  letter-spacing: 0.18em;
  color: $color-accent-dark;
}

.eyebrow span {
  width: .8rem;
  height: .8rem;
  border-radius: 50%;
  background: $color-accent;
}

.title {
  max-width: 62rem;
  margin: 0;
  font-size: clamp(3.4rem, 4vw, 5.4rem);
  font-weight: 300;
  line-height: 1;
  letter-spacing: -.05em;
  color: $color-text;
}

.title em {
  font-style: normal;
  color: $color-accent;
}

.storyLead {
  max-width: 46rem;
  margin: 1.4rem 0 0;
  font-size: 1.7rem;
  line-height: 1.5;
  color: rgba($color-text, .72);
}

.storyDetails {
  display: grid;
  gap: 1.6rem;
}

.storyYears {
  display: flex;
  align-items: end;
  gap: 1.8rem;
}

.storyYears strong {
  font-size: clamp(4.4rem, 5vw, 6rem);
  font-weight: 300;
  line-height: .9;
  letter-spacing: -.07em;
}

.storyYears strong span {
  color: $color-accent;
}

.storyYears p {
  margin: 0;
  font-size: 1.4rem;
  line-height: 1.4;
  color: $color-muted;
}

.description {
  margin: 0;
  font-size: clamp(1.6rem, 1.45vw, 1.9rem);
  line-height: 1.6;
  color: rgba($color-text, .76);
}

.storyVisible .storyHeading {
  @media (prefers-reduced-motion: no-preference) {
    animation: rise .65s ease both;
  }
}

.storyVisible .storyDetails {
  @media (prefers-reduced-motion: no-preference) {
    animation: rise .65s .12s ease both;
  }
}

.imageWrapper {
  @include respond-to(tablet-medium) {
    height: 55rem;
    min-height: 0;
  }
}

.heroText {
  @include respond-to(tablet-medium) {
    grid-template-columns: 1fr;
    gap: 2.4rem;
  }
}

.hero {
  @include respond-to(mobile) {
    padding-bottom: 7.2rem;
  }
}

.imageWrapper {
  @include respond-to(mobile) {
    height: clamp(43rem, 70svh, 55rem);
    min-height: 0;
    border-radius: 1rem;
  }
}

.sliderControls {
  @include respond-to(mobile) {
    right: 2rem;
    bottom: 1.6rem;
    left: 2rem;
    justify-content: space-between;
  }
}

.heroSwiper :global(.swiper-pagination) {
  @include respond-to(mobile) {
    bottom: 1.2rem;
  }
}

.heroSwiper :global(.swiper-button-prev),
  .heroSwiper :global(.swiper-button-next) {
  @include respond-to(mobile) {
    width: 4rem;
    height: 4rem;
  }
}

.heroSwiper :global(.swiper-button-prev:after),
  .heroSwiper :global(.swiper-button-next:after) {
  @include respond-to(mobile) {
    font-size: 1.6rem;
  }
}

.heroSwiper :global(.swiper-button-prev) {
  @include respond-to(mobile) {
    left: 0.8rem;
  }
}

.heroSwiper :global(.swiper-button-next) {
  @include respond-to(mobile) {
    right: 0.8rem;
  }
}

.heroText {
  @include respond-to(mobile) {
    margin-top: 4rem;
    padding: 0;
    gap: 2.4rem;
  }
}

.eyebrow {
  @include respond-to(mobile) {
    @include text(l4);
  }
}

.title {
  @include respond-to(mobile) {
    font-size: clamp(2.8rem, 8vw, 3.4rem);
    line-height: 1.1;
  }
}

.storyLead {
  @include respond-to(mobile) {
    font-size: 1.6rem;
  }
}

.description {
  @include respond-to(mobile) {
    font-size: 1.6rem;
  }
}
</style>
