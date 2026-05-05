<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import type { TeacherItem } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: TeacherItem;
}>();
// #endregion
</script>

<template>
  <article :class="$style.card">
    <div :class="$style.avatar" aria-hidden="true">
      <span>{{ content.name.slice(0, 1) }}</span>
    </div>

    <div :class="$style.body">
      <p :class="$style.role">{{ content.role }}</p>
      <h3 :class="$style.name">{{ content.name }}</h3>
      <p :class="$style.expertise">{{ content.expertise }}</p>

      <ul :class="$style.list">
        <li v-for="item in content.achievements" :key="item">{{ item }}</li>
      </ul>

      <ActionLink :action="content.action" />
    </div>
  </article>
</template>

<style module lang="scss">
.card {
  display: grid;
  gap: 20px;
  padding: 24px;
  border: 1px solid rgba($color-text, 0.08);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.86);
  box-shadow: 0 18px 54px rgba(43, 26, 11, 0.08);
}

.avatar {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 22px;
  background:
    radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.84), transparent 48%),
    linear-gradient(135deg, $color-accent, $color-accent-deep);
  color: $color-surface;
  font-size: 1.8rem;
  font-weight: 800;
}

.body {
  display: grid;
  gap: 12px;
}

.role,
.expertise,
.list {
  margin: 0;
}

.role {
  color: $color-muted;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.name {
  margin: 0;
  font-size: 1.42rem;
}

.expertise {
  color: rgba($color-text, 0.78);
  line-height: 1.6;
}

.list {
  display: grid;
  gap: 10px;
  padding: 0;
  list-style: none;
}

.list li {
  position: relative;
  padding-left: 18px;
  color: rgba($color-text, 0.76);
  line-height: 1.55;
}

.list li::before {
  content: "";
  position: absolute;
  top: 9px;
  left: 0;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba($color-accent, 0.72);
}
</style>
