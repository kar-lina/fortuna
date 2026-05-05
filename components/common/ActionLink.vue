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
  min-height: 50px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid transparent;
  text-decoration: none;
  font-weight: 600;
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    background-color 180ms ease,
    color 180ms ease;
}

.link:hover {
  transform: translateY(-2px);
}

.primary {
  background: $color-text;
  color: $color-surface;
}

.secondary {
  background: rgba(255, 255, 255, 0.72);
  border-color: rgba($color-text, 0.12);
  color: $color-text;
  backdrop-filter: blur(14px);
}

.text {
  min-height: auto;
  padding: 0;
  border-radius: 0;
  border: 0;
  color: $color-text;
  justify-content: flex-start;
  font-weight: 700;
}

.text:hover {
  transform: none;
  color: $color-accent-deep;
}
</style>
