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
    <div class="container">
      <div :class="$style.layout">
        <div :class="$style.content">
          <p :class="$style.eyebrow">{{ content.eyebrow }}</p>
          <h1 :class="$style.title">{{ content.title }}</h1>
          <p :class="$style.description">{{ content.description }}</p>
          <p :class="$style.description">{{ content.description_2 }}</p>

          <ul :class="$style.bullets">
            <li v-for="item in content.bullets" :key="item">{{ item }}</li>
          </ul>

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

          <!-- <LeadFormCard :content="content.form" /> -->
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.hero {
  position: relative;
  padding: 34px 0 96px;
}

.layout {
  // display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(360px, 0.9fr);
  gap: 28px;
  align-items: start;
}

.content {
  position: relative;
  z-index: 1;
  padding: 52px 0 20px;
}

.eyebrow {
  margin: 0;
  color: $color-muted;
  font-size: 0.84rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
}

.title {
  // max-width: 760px;
  margin: 18px 0 0;
  font-size: clamp(3.3rem, 7.2vw, 6.8rem);
  line-height: 0.92;
  letter-spacing: -0.055em;
}

.description {
  // max-width: 640px;
  margin: 26px 0 0;
  color: rgba($color-text, 0.78);
  font-size: 1.8rem;
  line-height: 1.7;
}

.bullets {
  display: flex;
  gap: 12px;

  // max-width: 540px;
  margin: 30px 0 0;
  padding: 0;
  list-style: none;
}

.bullets li {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  width: fit-content;
  padding: 11px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba($color-text, 0.08);
  flex-shrink: 0;
  flex-wrap: wrap;
}

.bullets li::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: $color-accent;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 34px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 38px;
}

.statCard {
  display: grid;
  gap: 10px;
  padding: 20px;
  border-radius: 24px;
  border: 1px solid rgba($color-text, 0.08);
  background: rgba(255, 252, 248, 0.82);
}

.statCard strong {
  font-size: 1.7rem;
}

.statCard span {
  color: rgba($color-text, 0.72);
  line-height: 1.55;
}

.visual {
  position: relative;
  display: grid;
  gap: 18px;
}

.orbit {
  position: absolute;
  top: -40px;
  right: -40px;
  width: 220px;
  height: 220px;
  border: 1px solid rgba($color-accent, 0.24);
  border-radius: 50%;
  box-shadow:
    0 0 0 22px rgba($color-accent, 0.05),
    0 0 0 44px rgba($color-accent, 0.03);
}

.cards {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  padding-top: 38px;
}

.visualCard {
  display: grid;
  gap: 10px;
  padding: 18px;
  border-radius: 22px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 244, 235, 0.84));
  border: 1px solid rgba($color-text, 0.08);
}

.visualCard:nth-child(2) {
  transform: translateY(26px);
}

.visualCard:nth-child(3) {
  transform: translateY(56px);
}

.visualCard h2,
.visualCard p {
  margin: 0;
}

.visualCard h2 {
  font-size: 1rem;
  line-height: 1.2;
}

.visualCard p {
  color: rgba($color-text, 0.72);
  line-height: 1.55;
}

@media (max-width: 1120px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .visual {
    max-width: 760px;
  }
}

@media (max-width: 720px) {
  .hero {
    padding-top: 18px;
    padding-bottom: 72px;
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
    padding-top: 24px;
  }
}
</style>
