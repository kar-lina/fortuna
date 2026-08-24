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
  <div class="container">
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
        <div :class="$style.orbit" />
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
.root {
  position: relative;
}

.actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 5.44rem;
  gap: 2.24rem;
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
  right: 0;
  width: 35.2rem;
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
  gap: 2rem;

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
  @include text(h3);
}

.visualCard p {
  @include text(p2);

  color: rgba($color-text, 0.72);
}

@include respond-to(tablet-medium) {
  .stats,
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stats {
    gap: 1.8rem;
  }

  .cards {
    padding-top: 4rem;
  }

  .visualCard:nth-child(3) {
    transform: none;
  }
}

@include respond-to(mobile) {
  .stats,
  .cards {
    grid-template-columns: 1fr;
  }

  .actions {
    align-items: stretch;
    margin-top: 3.2rem;
    gap: 1.2rem;
  }

  .stats {
    gap: 1.4rem;
    margin-top: 4rem;
  }

  .statCard {
    padding: 2rem;
    border-radius: 2.2rem;
    gap: 1rem;
  }

  .cards {
    gap: 1.4rem;
    padding-top: 4rem;
  }

  .visual {
    max-width: 76rem;
  }

  .visualCard:nth-child(2),
  .visualCard:nth-child(3) {
    transform: none;
  }

  .visualCard {
    border-radius: 2rem;
    gap: 1.2rem;
  }

  .visualCard h2,
  .statCard strong {
    @include text(h4);
  }

  .root {
    padding-top: 2.4rem;
  }
}
</style>
