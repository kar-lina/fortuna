<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import type { HeroContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: HeroContent;
}>();
// #endregion
</script>

<template>
  <section :class="$style.hero">
    <div :class="$style.imageWrapper">
       <img src="/public/img/hero.jpg" :class="$style.image">
      <div :class="['container', $style.heroText]">
          <p :class="$style.eyebrow">{{ content.eyebrow }}</p>
          <!-- <h1 :class="$style.title">{{ content.title }}</h1> -->
          <p :class="$style.description">{{ content.description }}</p>
          <p :class="$style.description">{{ content.description_2 }}</p>
          <ul :class="$style.bullets">
            <li v-for="item in content.bullets" :key="item">{{ item }}</li>
          </ul>
      </div>
     </div>
    <div class="container">
        <div :class="$style.content">

          <div :class="$style.actions">
            <ActionLink :action="content.primaryAction" />
            <ActionLink :action="content.secondaryAction" />
          </div>

          <div :class="$style.stats">
            <article v-for="item in content.stats" :key="item.label" :class="$style.statCard">
              <strong>{{ item.value }}</strong>
              <span>{{ item.label }}</span>
            </article>
          </div>
          <div :class="$style.visual">
            <div :class="$style.orbit" />
            <div :class="$style.cards">
              <article
                v-for="item in content.visualCards"
                :key="item.title"
                :class="$style.visualCard"
              >
                <h2>{{ item.title }}</h2>
                <p>{{ item.text }}</p>
              </article>
            </div>
          </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.hero {
  position: relative;
  padding: 0 0 15.36rem;
}

.imageWrapper {
  width: 100vw;
  height: 100vh;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.heroText {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    max-width: 60rem;
    margin: 9.6rem;
    padding: 3.2rem;
    border-radius: 3.2rem;
    text-align: left;
    backdrop-filter: blur(2rem);
}

.content {
  position: relative;
  padding: 0 3.2rem;
}

.eyebrow {
  margin: 0;
  text-transform: uppercase;

  @include text(l3);

  letter-spacing: 0.18em;
  color: $color-muted;
}

.title {
  margin: 2.88rem 0 0;

  @include text(title);

  letter-spacing: -0.055em;
  color:  #fff;
}

.description {
  margin: 2.6rem 0 0;

  @include text(h3);

  color: rgba($color-text, 0.78);
  color:  #fff;
}

.bullets {
  display: flex;
  flex-wrap: wrap;
  margin: 4.8rem 0 0;
  padding: 0;
  list-style: none;
  gap: 1.92rem;
}

.bullets li {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  flex-wrap: wrap;
  width: fit-content;
  padding: .96rem 1.6rem;
  border-radius: 99.9rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: rgb(255 255 255 / 10%);
  color:  #fff;
  gap: 1.92rem;
  backdrop-filter: blur(4rem);
}

.bullets li:before {
  content: "";
  width: 1.28rem;
  height: 1.28rem;
  border-radius: 50%;
  background: $color-accent;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 2.24rem;
  margin-top: 5.44rem;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.56rem;
  margin-top: 6.08rem;
}

.statCard {
  display: grid;
  gap: 1.6rem;
  padding: 3.2rem;
  border-radius: 3.2rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: rgb(255 252 248 / 82%);
}

.statCard strong {
  @include text(h3);
}

.statCard span {
  @include text(p2);

  color: rgba($color-text, 0.72);
}

.visual {
  position: relative;
  display: grid;
  gap: 1.8rem;
  user-select: none;
  pointer-events: none;
}

.orbit {
  position: absolute;
  top: -6.4rem;
  right: -6.4rem;
  width: 352rem;
  height: 35.2rem;
  border-radius: 50%;
  border: .1rem solid rgba($color-accent, 0.24);
  box-shadow:
    0 0 0 2.2rem rgba($color-accent, 0.05),
    0 0 0 4.4rem rgba($color-accent, 0.03);
}

.cards {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.24rem;
  padding-top: 6.08rem;
}

.visualCard {
  display: grid;
  padding: 1.8rem;
  border-radius: 2.2rem;
  border: .1rem solid rgba($color-text, 0.08);
  background:
    linear-gradient(180deg, rgb(255 255 255 / 92%), rgb(255 244 235 / 84%));
  gap: 1rem;
}

.visualCard:nth-child(2) {
  transform: translateY(2.6rem);
}

.visualCard:nth-child(3) {
  transform: translateY(5.6rem);
}

.visualCard h2,
.visualCard p {
  margin: 0;
}

.visualCard h2 {
  @include text(h6);
}

.visualCard p {
  @include text(p2);

  color: rgba($color-text, 0.72);
}

@include respond-to(laptop) {
  .layout {
    grid-template-columns: 1fr;
  }

  .visual {
    max-width: 76rem;
  }
}

@include respond-to(mobile) {
  .hero {
    padding-top: 1.8rem;
    padding-bottom: 7.2rem;
  }

  .stats,
  .cards {
    grid-template-columns: 1fr;
  }

  .visualCard:nth-child(2),
  .visualCard:nth-child(3) {
    transform: none;
  }

  .content {
    padding-top: 2.4rem;
  }
}
</style>
