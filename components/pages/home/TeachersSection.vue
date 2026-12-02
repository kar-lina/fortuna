<script setup lang="ts">
// #region Imports
import SectionHeading from "@/components/common/SectionHeading.vue";
import TeacherCard from "@/components/common/TeacherCard.vue";
import type { TeachersContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: TeachersContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section" :class="$style.TeachersSection">
    <div class="container">
      <div :class="$style.layout">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
        />

        <div :class="$style.grid">
          <TeacherCard
            v-for="item in content.items"
            :key="item.name"
            :content="item"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.TeachersSection {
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

.grid {
  @include respond-to(tablet) {
    grid-template-columns: 1fr;
  }
}

.layout {
  @include respond-to(mobile) {
    gap: 2rem;
  }
}
</style>
