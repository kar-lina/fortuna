<script setup lang="ts">
// #region Imports
import ActionLink from "@/components/common/ActionLink.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { RentContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: RentContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" class="section">
    <div class="container">
      <div :class="$style.card">
        <div :class="$style.content">
          <SectionHeading
            :label="content.label"
            :title="content.title"
            :description="content.description"
          />

          <ul :class="$style.list">
            <li v-for="item in content.features" :key="item">{{ item }}</li>
          </ul>

          <ActionLink :action="content.action" />
        </div>

        <div :class="$style.visual" aria-hidden="true">
          <div :class="$style.floor" />
          <div :class="$style.pillar" />
          <div :class="$style.glow" />
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(260px, 0.7fr);
  gap: 24px;
  padding: 30px;
  border-radius: 34px;
  background:
    linear-gradient(135deg, rgba(255, 245, 236, 0.94), rgba(255, 255, 255, 0.84));
  border: 1px solid rgba($color-text, 0.08);
}

.content {
  display: grid;
  gap: 28px;
}

.list {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.list li {
  position: relative;
  padding-left: 20px;
  color: rgba($color-text, 0.78);
  line-height: 1.65;
}

.list li::before {
  content: "";
  position: absolute;
  top: 10px;
  left: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: $color-accent;
}

.visual {
  position: relative;
  min-height: 320px;
  border-radius: 28px;
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.8), rgba(255, 238, 223, 0.9));
}

.floor {
  position: absolute;
  inset: auto 0 0;
  height: 32%;
  background:
    linear-gradient(90deg, rgba($color-accent, 0.2), rgba($color-accent-deep, 0.34));
  clip-path: polygon(0 40%, 100% 0, 100% 100%, 0 100%);
}

.pillar {
  position: absolute;
  top: 12%;
  right: 14%;
  width: 32%;
  height: 58%;
  border-radius: 999px;
  border: 1px solid rgba($color-text, 0.08);
  background: rgba(255, 255, 255, 0.6);
}

.glow {
  position: absolute;
  top: 18%;
  left: 14%;
  width: 34%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba($color-accent, 0.46), transparent 70%);
}

@media (max-width: 980px) {
  .card {
    grid-template-columns: 1fr;
  }
}
</style>
