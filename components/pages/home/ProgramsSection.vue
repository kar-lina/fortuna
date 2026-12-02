<script setup lang="ts">
// #region Imports
// Types
import type { ProgramsContent } from "@/types/home";
// Components
import ActionLink from "@/components/common/ActionLink.vue";
import ProgramCard from "@/components/common/ProgramCard.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
// #endregion

// #region Props
defineProps<{
  content: ProgramsContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section" :class="$style.ProgramsSection">
    <div class="container">
      <div :class="$style.layout">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
        />

        <div :class="$style.categories">
          <ProgramCard
            v-for="item in content.categories"
            :key="item.title"
            :content="item"
            variant="category"
          />
        </div>

        <div :class="$style.featuredBlock">
          <div :class="$style.featuredGrid">
            <ProgramCard
              v-for="item in content.featured"
              :key="item.title"
              :content="item"
              variant="featured"
            />
          </div>

          <ActionLink :action="content.cta" />
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.ProgramsSection {
  --component-root: 1;
}

.layout {
  display: grid;
  gap: 2.8rem;
}

.categories {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.8rem;
}

.featuredBlock {
  display: grid;
  gap: 2.2rem;
  padding: 2.8rem;
  border-radius: .8rem;
  background: radial-gradient(circle at top right, rgba($color-accent, 0.18), transparent 28%),
    rgb(22 22 22 / 98%);
}

.featuredGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.8rem;
}

.categories,
  .featuredGrid {
  @include respond-to(tablet) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.categories,
  .featuredGrid {
  @include respond-to(mobile) {
    grid-template-columns: 1fr;
  }
}

.featuredBlock {
  @include respond-to(mobile) {
    padding: 1.6rem;
    border-radius: .8rem;
  }
}
</style>
