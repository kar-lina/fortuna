<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { RentContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: RentContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section" :class="$style.RentSection">
    <div class="container">
      <div :class="$style.card">
        <div :class="$style.content">
          <SectionHeading
            :label="content.label"
            :title="content.title"
            :description="content.description"
          />

          <ul :class="$style.list">
            <li v-for="item in content.features" :key="item">{{ item }}</li>
          </ul>

          <ActionLink :action="content.action" />
        </div>

        <div :class="$style.visual" aria-hidden="true">
          <div :class="$style.floor" />
          <div :class="$style.pillar" />
          <div :class="$style.glow" />
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.RentSection {
  --component-root: 1;
}

.card {
  display: grid;
  padding: 3rem;
  border-radius: .8rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: linear-gradient(135deg, rgb(255 245 236 / 94%), rgb(255 255 255 / 84%));
  grid-template-columns: minmax(0, 1fr) minmax(26rem, 0.7fr);
  gap: 2.4rem;
}

.content {
  display: grid;
  gap: 2.8rem;
}

.list {
  display: grid;
  gap: 1.2rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.list li {
  position: relative;
  padding-left: 2rem;

  @include text(p2);

  color: rgba($color-text, 0.78);
}

.list li:before {
  content: "";
  position: absolute;
  top: 1rem;
  left: 0;
  width: .8rem;
  height: .8rem;
  border-radius: 50%;
  background: $color-accent;
}

.visual {
  position: relative;
  overflow: hidden;
  min-height: 32rem;
  border-radius: .8rem;
  background: linear-gradient(180deg, rgb(255 255 255 / 80%), rgb(255 238 223 / 90%));
}

.floor {
  position: absolute;
  inset: auto 0 0;
  height: 32%;
  background: linear-gradient(90deg, rgba($color-accent, 0.2), rgba($color-accent-deep, 0.34));
  clip-path: polygon(0 40%, 100% 0, 100% 100%, 0 100%);
}

.pillar {
  position: absolute;
  top: 12%;
  right: 14%;
  width: 32%;
  height: 58%;
  border-radius: .8rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: rgb(255 255 255 / 60%);
}

.glow {
  position: absolute;
  top: 18%;
  left: 14%;
  width: 34%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba($color-accent, 0.46), transparent 70%);
}

.card {
  @include respond-to(tablet-medium) {
    grid-template-columns: 1fr;
  }
}
</style>
