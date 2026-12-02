<script setup lang="ts">
// #region Imports
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { AboutContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: AboutContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section" :class="$style.AboutSection">
    <div class="container">
      <div :class="$style.layout">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
        />

        <div :class="$style.principles">
          <article v-for="item in content.principles" :key="item.index" :class="$style.card">
            <span :class="$style.index">{{ item.index }}</span>
            <h3 :class="$style.title">{{ item.title }}</h3>
            <p :class="$style.text">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.AboutSection {
  --component-root: 1;
}

.layout {
  display: grid;
  gap: 3rem;
}

.principles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.8rem;
}

.card {
  display: grid;
  padding: 2.4rem;
  border-radius: .8rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: #edf4f1;
  gap: 2rem;
}

.index {
  @include text(l2-regular);

  letter-spacing: 0.18em;
  color: $color-accent-deep;
}

.title,
.text {
  margin: 0;
}

.title {
  @include text(h3);
}

.text {
  @include text(p2);

  color: rgba($color-text, 0.76);
}

.principles {
  @include respond-to(tablet) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.principles {
  @include respond-to(mobile) {
    grid-template-columns: 1fr;
  }
}

.card {
  @include respond-to(mobile) {
    padding: 2rem;
    border-radius: .8rem;
    gap: 1.4rem;
  }
}

.title {
  @include respond-to(mobile) {
    @include text(h4);
  }
}

.text {
  @include respond-to(mobile) {
    @include text(p3);
  }
}
</style>
