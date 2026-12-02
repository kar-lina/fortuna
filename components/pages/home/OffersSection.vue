<script setup lang="ts">
// #region Imports
import OfferCard from "@/components/common/OfferCard.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { OffersContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: OffersContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section" :class="$style.OffersSection">
    <div class="container">
      <div :class="$style.layout">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
        />

        <div :class="$style.grid">
          <OfferCard
            v-for="item in content.cards"
            :key="item.title"
            :content="item"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.OffersSection {
  --component-root: 1;
}

.layout {
  display: grid;
  gap: 2.8rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.8rem;
}

.grid {
  @include respond-to(tablet-medium) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.grid {
  @include respond-to(mobile) {
    grid-template-columns: 1fr;
  }
}
</style>
