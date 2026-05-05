<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import ProgramCard from "@/components/common/ProgramCard.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { ProgramsContent } from "@/types/home";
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
  gap: 28px;
}

.categories {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.featuredBlock {
  display: grid;
  gap: 22px;
  padding: 28px;
  border-radius: 32px;
  background:
    radial-gradient(circle at top right, rgba($color-accent, 0.18), transparent 28%),
    rgba(22, 22, 22, 0.98);
}

.featuredGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 980px) {
  .categories,
  .featuredGrid {
    grid-template-columns: 1fr;
  }
}
</style>
