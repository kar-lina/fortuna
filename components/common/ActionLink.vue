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
    :class="[$style.link, $style[action.variant ?? 'primary']]"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noreferrer' : undefined"
  >
    {{ action.label }}
  </a>
</template>

<style module lang="scss">
.link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 5rem;
  padding: 0 2.2rem;
  border-radius: 99.9rem;
  border: .1rem solid transparent;
  text-decoration: none;
  font-weight: 600;
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    background-color 180ms ease,
    color 180ms ease;
}

.link:hover {
  transform: translateY(-.2rem);
}

.primary {
  background: $color-text;
  color: $color-surface;
}

.secondary {
  border-color: rgba($color-text, 0.12);
  background: rgb(255 255 255 / 72%);
  color: $color-text;
  backdrop-filter: blur(1.4rem);
}

.text {
  justify-content: flex-start;
  min-height: auto;
  padding: 0;
  border-radius: 0;
  border: 0;
  font-weight: 700;
  color: $color-text;
}

.text:hover {
  color: $color-accent-deep;
  transform: none;
}

@include respond-to(mobile) {
  .link {
    width: 100%;
    min-height: 4.8rem;
    padding: 0 1.8rem;
    text-align: center;

    @include text(l3-regular);
  }

  .text {
    width: auto;
  }
}
</style>
