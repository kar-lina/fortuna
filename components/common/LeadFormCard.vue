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
  gap: 16px;
  padding: 28px;
  border: 1px solid rgba($color-text, 0.08);
  border-radius: 28px;
  background: rgba(255, 252, 248, 0.92);
  box-shadow: 0 28px 90px rgba(43, 26, 11, 0.12);
}

.compact {
  background: rgba(255, 255, 255, 0.96);
}

.badge {
  margin: 0;
  color: $color-muted;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.title {
  margin: 0;
  font-size: 1.65rem;
  line-height: 1.08;
}

.description {
  margin: 0;
  color: rgba($color-text, 0.76);
  line-height: 1.65;
}

.field {
  display: grid;
  gap: 8px;
}

.label {
  font-size: 0.92rem;
  color: rgba($color-text, 0.78);
}

.input {
  min-height: 52px;
  padding: 0 16px;
  border: 1px solid rgba($color-text, 0.1);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.9);
  color: $color-text;
  outline: none;
}

.input:focus {
  border-color: rgba($color-accent, 0.42);
  box-shadow: 0 0 0 4px rgba($color-accent, 0.12);
}

.disclaimer {
  margin: 0;
  color: rgba($color-text, 0.62);
  font-size: 0.82rem;
  line-height: 1.55;
}
</style>
