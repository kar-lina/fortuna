<script setup lang="ts">
// #region Imports
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { FirstVisitContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: FirstVisitContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section">
    <div class="container">
      <div :class="$style.layout">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
        />

        <div :class="$style.steps">
          <article v-for="item in content.steps" :key="item.index" :class="$style.card">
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
.layout {
  display: grid;
  gap: 3rem;
}

.steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem;
}

.card {
  display: grid;
  padding: 2.4rem;
  border-radius: 2.6rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: rgb(255 255 255 / 86%);
  gap: 1.4rem;
}

.index {
  @include text(l3-regular);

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

@include respond-to(tablet) {
  .steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@include respond-to(mobile) {
  .steps {
    grid-template-columns: 1fr;
  }

  .card {
    padding: 2rem;
    border-radius: 2.2rem;
  }

  .title {
    @include text(h4);
  }

  .text {
    @include text(p3);
  }
}
</style>
