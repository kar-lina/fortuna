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
  <section :id="content.id" class="section">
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
  border-radius: 3.2rem;
  background:
    radial-gradient(circle at top right, rgba($color-accent, 0.18), transparent 28%),
    rgb(22 22 22 / 98%);
}

.featuredGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.8rem;
}

@include respond-to(tablet) {
  .categories,
  .featuredGrid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@include respond-to(mobile) {
  .categories,
  .featuredGrid {
    grid-template-columns: 1fr;
  }

  .featuredBlock {
    padding: 1.6rem;
    border-radius: 2.4rem;
  }
}
</style>
