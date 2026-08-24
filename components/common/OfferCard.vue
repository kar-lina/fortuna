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
  <article :class="$style.card">
    <p :class="$style.meta">{{ content.meta }}</p>
    <h3 :class="$style.title">{{ content.title }}</h3>
    <p :class="$style.text">{{ content.text }}</p>
    <ActionLink :action="content.action" />
  </article>
</template>

<style module lang="scss">
.card {
  display: grid;
  min-height: 100%;
  padding: 2.4rem;
  border-radius: 2.4rem;
  border: .1rem solid rgba($color-text, 0.08);
  background:
    radial-gradient(circle at top right, rgba($color-accent, 0.22), transparent 40%),
    rgb(255 252 248 / 94%);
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

@include respond-to(mobile) {
  .card {
    padding: 2rem;
    border-radius: 2rem;
  }

  .title {
    @include text(h5);
  }

  .text {
    @include text(p3);
  }
}
</style>
