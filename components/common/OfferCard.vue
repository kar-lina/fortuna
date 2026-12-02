<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import type { OfferItem } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: OfferItem;
}>();
// #endregion
</script>

<template>
  <article :class="[$style.OfferCard, $style.card]">
    <p :class="$style.meta">{{ content.meta }}</p>
    <h3 :class="$style.title">{{ content.title }}</h3>
    <p :class="$style.text">{{ content.text }}</p>
    <ActionLink :action="content.action" />
  </article>
</template>

<style module lang="scss">
.OfferCard {
  --component-root: 1;
}

.card {
  display: grid;
  min-height: 100%;
  padding: 2.4rem;
  border-radius: .8rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: radial-gradient(circle at top right, rgba($color-accent, 0.16), transparent 45%),
    #f1f5f2;
  gap: 1.4rem;
}

.meta,
.title,
.text {
  margin: 0;
}

.meta {
  text-transform: uppercase;

  @include text(l4);

  letter-spacing: 0.16em;
  color: $color-muted;
}

.title {
  @include text(h4);
}

.text {
  @include text(p2);

  color: rgba($color-text, 0.78);
}

.card {
  @include respond-to(mobile) {
    padding: 2rem;
    border-radius: .8rem;
  }
}

.title {
  @include respond-to(mobile) {
    @include text(h5);
  }
}

.text {
  @include respond-to(mobile) {
    @include text(p3);
  }
}
</style>
