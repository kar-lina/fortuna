<script setup lang="ts">
// #region Imports
import type { ContactCardContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  items: ContactCardContent[];
}>();
// #endregion
</script>

<template>
  <div :class="[$style.ContactList, $style.grid]">
    <article v-for="item in items" :key="item.title" :class="$style.card">
      <h3 :class="$style.title">{{ item.title }}</h3>
      <ul :class="$style.list">
        <li v-for="line in item.lines" :key="line">{{ line }}</li>
      </ul>
    </article>
  </div>
</template>

<style module lang="scss">
.ContactList {
  --component-root: 1;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.8rem;
}

.card {
  padding: 2.2rem;
  border-radius: .8rem;
  border: .1rem solid rgb(255 250 246 / 12%);
  background: rgb(255 250 246 / 6%);
}

.title {
  margin: 0 0 1.4rem;

  @include text(h5);

  color: $color-surface;
}

.list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;

  @include text(p2);

  color: rgb(255 250 246 / 78%);
  gap: 1rem;
}

.grid {
  @include respond-to(tablet) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.grid {
  @include respond-to(mobile) {
    grid-template-columns: 1fr;
  }
}

.card {
  @include respond-to(mobile) {
    padding: 1.8rem;
    border-radius: .8rem;
  }
}

.list {
  @include respond-to(mobile) {
    @include text(p3);
  }
}
</style>
