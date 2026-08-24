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
  <section :id="content.id" class="section">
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
.layout {
  display: grid;
  gap: 2.8rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.8rem;
}

@include respond-to(tablet-medium) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@include respond-to(mobile) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
