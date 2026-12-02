<script setup lang="ts">
// #region Imports
import type { ActionLink } from "@/types/home";
// #endregion

// #region Props
const props = defineProps<{
  action: ActionLink;
}>();
// #endregion

// #region Computed
const isExternal = computed(() => props.action.href.startsWith("http"));
// #endregion
</script>

<template>
  <a
    :href="action.href"
    :class="[$style.ActionLink, [$style.link, $style[action.variant ?? 'primary']]]"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noreferrer' : undefined"
  >
    {{ action.label }}
  </a>
</template>

<style module lang="scss">
.ActionLink {
  --component-root: 1;
}

.link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 5.2rem;
  padding: 1.2rem 2rem;
  border-radius: 1.2rem;
  border: .1rem solid transparent;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.3;
  transition: border-color 180ms ease,
    background-color 180ms ease,
    color 180ms ease;
}

.primary {
  background: $color-accent-dark;
  color: $color-surface;
}

.primary:hover {
  background: #073d3b;
}

.secondary {
  border-color: rgba($color-accent-dark, .24);
  background: transparent;
  color: $color-accent-dark;
}

.secondary:hover {
  border-color: $color-accent;
  background: rgba($color-accent, .07);
}

.text {
  justify-content: flex-start;
  min-height: auto;
  padding: 0;
  border-radius: 0;
  border: 0;
  gap: .8rem;
  font-weight: 500;
  color: $color-text;
}

.text:hover {
  color: $color-accent-deep;
}

.link {
  @include respond-to(mobile) {
    width: 100%;
    min-height: 4.8rem;
    padding: 1.2rem 1.6rem;
    text-align: center;
    font-size: 1.4rem;
  }
}

.text {
  @include respond-to(mobile) {
    width: auto;
    padding: 0;
  }
}
</style>
