<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { ClubLifeContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: ClubLifeContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section" :class="$style.ClubLifeSection">
    <div class="container">
      <div :class="$style.layout">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
        />

        <div :class="$style.grid">
          <article
            v-for="item in content.items"
            :key="item.id"
            :class="$style.card"
          >
            <div :class="$style.imageWrap">
              <img
                :src="item.imageSrc"
                :alt="item.title"
                :class="$style.image"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              >
              <div :class="$style.gradient" aria-hidden="true" />
              <div :class="$style.caption">
                <h3 :class="$style.cardTitle">{{ item.title }}</h3>
                <p :class="$style.cardText">{{ item.caption }}</p>
              </div>
            </div>
          </article>
        </div>

        <div :class="$style.cta">
          <ActionLink :action="content.cta" />
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.ClubLifeSection {
  --component-root: 1;
}

.layout {
  display: grid;
  gap: 2.8rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.8rem;
}

.card {
  overflow: hidden;
  border-radius: .8rem;
  border: .1rem solid rgba($color-text, 0.08);
}

.imageWrap {
  position: relative;
  aspect-ratio: 4 / 3;
  background: rgba($color-text, 0.06);
}

.image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 35%,
    rgb(12 10 8 / 78%) 100%
  );
  pointer-events: none;
}

.caption {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  padding: 2rem 2.2rem 2.2rem;
}

.cardTitle {
  margin: 0;

  @include text(h3);

  color: #fff;
}

.cardText {
  margin: 0.8rem 0 0;

  @include text(p1);

  color: rgb(255 255 255 / 88%);
}

.cta {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}

.grid {
  @include respond-to(tablet-medium) {
    grid-template-columns: 1fr;
  }
}

.caption {
  @include respond-to(mobile) {
    padding: 1.6rem;
  }
}

.cardTitle {
  @include respond-to(mobile) {
    @include text(h4);
  }
}

.cardText {
  @include respond-to(mobile) {
    @include text(p3);
  }
}
</style>
