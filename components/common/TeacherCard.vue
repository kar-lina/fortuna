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
  padding: 2.4rem;
  border-radius: 2.8rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: rgb(255 255 255 / 86%);
  gap: 2rem;
  box-shadow: 0 1.8rem 5.4rem rgb(43 26 11 / 8%);
}

.avatar {
  display: grid;
  width: 7.2rem;
  height: 7.2rem;
  border-radius: 2.2rem;
  background:
    radial-gradient(circle at 30% 30%, rgb(255 255 255 / 84%), transparent 48%),
    linear-gradient(135deg, $color-accent, $color-accent-deep);

  @include text(h3);

  color: $color-surface;
  place-items: center;
}

.body {
  display: grid;
  gap: 1.2rem;
}

.role,
.expertise,
.list {
  margin: 0;
}

.role {
  text-transform: uppercase;

  @include text(l4);

  letter-spacing: 0.16em;
  color: $color-muted;
}

.name {
  margin: 0;

  @include text(h4);
}

.expertise {
  @include text(p2);

  color: rgba($color-text, 0.78);
}

.list {
  display: grid;
  gap: 1rem;
  padding: 0;
  list-style: none;
}

.list li {
  position: relative;
  padding-left: 1.8rem;

  @include text(p2);

  color: rgba($color-text, 0.76);
}

.list li:before {
  content: "";
  position: absolute;
  top: .9rem;
  left: 0;
  width: .7rem;
  height: .7rem;
  border-radius: 50%;
  background: rgba($color-accent, 0.72);
}

@include respond-to(mobile) {
  .card {
    padding: 2rem;
    border-radius: 2.2rem;
  }

  .avatar {
    width: 6.4rem;
    height: 6.4rem;
    border-radius: 1.8rem;
  }

  .name {
    @include text(h5);
  }

  .expertise,
  .list li {
    @include text(p3);
  }
}
</style>
