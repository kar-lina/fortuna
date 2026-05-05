<script setup lang="ts">
// #region Imports
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { AboutContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: AboutContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section">
    <div class="container">
      <div :class="$style.layout">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
        />

        <div :class="$style.principles">
          <article v-for="item in content.principles" :key="item.index" :class="$style.card">
            <span :class="$style.index">{{ item.index }}</span>
            <h3 :class="$style.title">{{ item.title }}</h3>
            <p :class="$style.text">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.layout {
  display: grid;
  gap: 30px;
}

.principles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.card {
  display: grid;
  gap: 14px;
  padding: 24px;
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba($color-text, 0.08);
}

.index {
  color: $color-accent-deep;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.18em;
}

.title,
.text {
  margin: 0;
}

.title {
  font-size: 1.28rem;
}

.text {
  color: rgba($color-text, 0.76);
  line-height: 1.68;
}

@media (max-width: 900px) {
  .principles {
    grid-template-columns: 1fr;
  }
}
</style>
