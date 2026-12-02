<script setup lang="ts">
// #region Imports
// Types
import type { ActionLink as ActionLinkModel, ContentCard, StatItem } from "@/types/home";
// Components
import ActionLink from "@/components/common/ActionLink.vue";

// #endregion
defineProps<{
  primaryAction: ActionLinkModel;
  secondaryAction: ActionLinkModel;
  stats: StatItem[];
  visualCards: ContentCard[];
}>();
</script>

<template>
  <div class="container" :class="$style.HeroBody">
    <div :class="$style.root">
      <div :class="$style.actions">
        <ActionLink :action="primaryAction" />
        <ActionLink :action="secondaryAction" />
      </div>

      <div :class="$style.stats">
        <article v-for="item in stats" :key="item.label" :class="$style.statCard">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </article>
      </div>

      <div :class="$style.visual">
        <div :class="$style.cards">
          <article
            v-for="item in visualCards"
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
</template>

<style module lang="scss">
.HeroBody {
  --component-root: 1;
}

.root {
  position: relative;
}

.actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 3rem;
  gap: 1.2rem;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.2rem;
  margin-top: 3.2rem;
}

.statCard {
  display: grid;
  gap: 1.6rem;
  padding: 2rem;
  border-radius: .8rem;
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

.cards {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.2rem;
  padding-top: 1.2rem;
}

.visualCard {
  display: grid;
  padding: 1.8rem;
  border-radius: .8rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: linear-gradient(180deg, rgb(255 255 255 / 92%), rgb(255 244 235 / 84%));
  gap: 2rem;
}

.visualCard h2,
.visualCard p {
  margin: 0;
}

.visualCard h2 {
  @include text(h3);
}

.visualCard p {
  @include text(p2);

  color: rgba($color-text, 0.72);
}

.stats,
  .cards {
  @include respond-to(tablet-medium) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.stats {
  @include respond-to(tablet-medium) {
    gap: 1.8rem;
  }
}

.cards {
  @include respond-to(tablet-medium) {
    padding-top: 1.2rem;
  }
}

.visualCard:nth-child(3) {
  @include respond-to(tablet-medium) {
    transform: none;
  }
}

.stats,
  .cards {
  @include respond-to(mobile) {
    grid-template-columns: 1fr;
  }
}

.actions {
  @include respond-to(mobile) {
    align-items: stretch;
    margin-top: 3.2rem;
    gap: 1.2rem;
  }
}

.stats {
  @include respond-to(mobile) {
    gap: 1.4rem;
    margin-top: 4rem;
  }
}

.statCard {
  @include respond-to(mobile) {
    display: grid;
    grid-template-columns: 5.2rem minmax(0, 1fr);
    align-items: center;
    padding: 1.6rem;
    border-radius: .8rem;
    gap: 1rem;
  }
}

.cards {
  @include respond-to(mobile) {
    gap: 1.4rem;
    padding-top: 1.2rem;
  }
}

.visual {
  @include respond-to(mobile) {
    max-width: 76rem;
  }
}

.visualCard:nth-child(2),
  .visualCard:nth-child(3) {
  @include respond-to(mobile) {
    transform: none;
  }
}

.visualCard {
  @include respond-to(mobile) {
    padding: 1.6rem;
    border-radius: .8rem;
    gap: 1.2rem;
  }
}

.visualCard h2 {
  @include respond-to(mobile) {
    font-size: 2rem;
    font-weight: 500;
    line-height: 1.25;
  }
}

.visualCard p, .statCard span {
  @include respond-to(mobile) {
    font-size: 1.6rem;
    line-height: 1.5;
  }
}

.statCard strong {
  @include respond-to(mobile) {
    font-size: 2.4rem;
    font-weight: 500;
    line-height: 1.15;
  }
}

.root {
  @include respond-to(mobile) {
    padding-top: 2.4rem;
  }
}
</style>
