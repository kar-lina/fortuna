<script setup lang="ts">
// #region Imports
import ContactList from "@/components/common/ContactList.vue";
import LeadFormCard from "@/components/common/LeadFormCard.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { ContactsContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: ContactsContent;
}>();
// #endregion
</script>

<template>
  <section :id="content.id" :class="$style.section">
    <div class="container">
      <div :class="$style.shell">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
          tone="light"
        />

        <ContactList :items="content.cards" />

        <div :class="$style.bottom">
          <article :class="$style.mapCard">
            <p :class="$style.mapLabel">{{ content.mapNote.title }}</p>
            <p :class="$style.mapText">{{ content.mapNote.text }}</p>
            <div :class="$style.mapVisual" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </article>

          <LeadFormCard :content="content.form" compact />
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.section {
  padding: 0 0 clamp(72px, 10vw, 120px);
}

.shell {
  display: grid;
  gap: 28px;
  padding: 32px;
  border-radius: 36px;
  background:
    radial-gradient(circle at top right, rgba($color-accent, 0.32), transparent 28%),
    linear-gradient(180deg, #181818 0%, #0f0f0f 100%);
}

.bottom {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(340px, 0.95fr);
  gap: 20px;
  align-items: start;
}

.mapCard {
  display: grid;
  gap: 18px;
  padding: 24px;
  min-height: 100%;
  border-radius: 28px;
  border: 1px solid rgba(255, 250, 246, 0.12);
  background: rgba(255, 250, 246, 0.06);
}

.mapLabel,
.mapText {
  margin: 0;
}

.mapLabel {
  color: rgba(255, 250, 246, 0.68);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.mapText {
  max-width: 440px;
  color: rgba(255, 250, 246, 0.82);
  line-height: 1.7;
}

.mapVisual {
  position: relative;
  min-height: 280px;
  border-radius: 24px;
  overflow: hidden;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
}

.mapVisual span {
  position: absolute;
  border-radius: 999px;
}

.mapVisual span:nth-child(1) {
  inset: 18% 20% auto;
  height: 1px;
  background: rgba(255, 250, 246, 0.18);
  box-shadow:
    0 44px 0 rgba(255, 250, 246, 0.14),
    0 88px 0 rgba(255, 250, 246, 0.12),
    0 132px 0 rgba(255, 250, 246, 0.1);
}

.mapVisual span:nth-child(2) {
  top: 18%;
  bottom: 16%;
  left: 28%;
  width: 1px;
  background: rgba(255, 250, 246, 0.18);
  box-shadow:
    56px 0 0 rgba(255, 250, 246, 0.12),
    112px 0 0 rgba(255, 250, 246, 0.1);
}

.mapVisual span:nth-child(3) {
  top: 42%;
  left: 48%;
  width: 22px;
  height: 22px;
  background: radial-gradient(circle, #fff8f2 10%, $color-accent 55%, rgba($color-accent, 0) 72%);
  box-shadow: 0 0 0 14px rgba($color-accent, 0.12);
}

@media (max-width: 980px) {
  .bottom {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .shell {
    padding: 22px;
  }
}
</style>
