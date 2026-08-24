<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import type { FormContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: FormContent;
  compact?: boolean;
}>();
// #endregion
</script>

<template>
  <form :id="content.anchorId" :class="[$style.card, compact ? $style.compact : null]" @submit.prevent>
    <p :class="$style.badge">{{ content.badge }}</p>
    <h3 :class="$style.title">{{ content.title }}</h3>
    <p :class="$style.description">{{ content.description }}</p>

    <label
      v-for="field in content.fields"
      :key="field.name"
      :class="$style.field"
    >
      <span :class="$style.label">{{ field.label }}</span>
      <input
        :name="field.name"
        :type="field.type"
        :placeholder="field.placeholder"
        :class="$style.input"
      >
    </label>

    <ActionLink :action="content.button" />
    <p :class="$style.disclaimer">{{ content.disclaimer }}</p>
  </form>
</template>

<style module lang="scss">
.card {
  display: grid;
  padding: 2.8rem;
  border-radius: 2.8rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: rgb(255 252 248 / 92%);
  gap: 1.6rem;
  box-shadow: 0 2.8rem 9rem rgb(43 26 11 / 12%);
}

.compact {
  background: rgb(255 255 255 / 96%);
}

.badge {
  margin: 0;
  text-transform: uppercase;

  @include text(l4);

  letter-spacing: 0.16em;
  color: $color-muted;
}

.title {
  margin: 0;

  @include text(h3);
}

.description {
  margin: 0;

  @include text(p2);

  color: rgba($color-text, 0.76);
}

.field {
  display: grid;
  gap: .8rem;
}

.label {
  @include text(l3);

  color: rgba($color-text, 0.78);
}

.input {
  min-height: 5.2rem;
  padding: 0 1.6rem;
  border-radius: 1.6rem;
  border: .1rem solid rgba($color-text, 0.1);
  background: rgb(255 255 255 / 90%);
  outline: none;
  color: $color-text;
}

.input:focus {
  border-color: rgba($color-accent, 0.42);
  box-shadow: 0 0 0 .4rem rgba($color-accent, 0.12);
}

.disclaimer {
  margin: 0;

  @include text(p3);

  color: rgba($color-text, 0.62);
}

@include respond-to(mobile) {
  .card {
    padding: 2rem;
    border-radius: 2.2rem;
  }

  .title {
    @include text(h4);
  }

  .description,
  .disclaimer {
    @include text(p3);
  }

  .input {
    min-height: 4.8rem;
    border-radius: 1.4rem;
  }
}
</style>
