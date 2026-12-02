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
  <section :id="content.id" :class="[$style.ContactsSection, $style.section]">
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
.ContactsSection {
  --component-root: 1;
}

.section {
  padding: 0 0 clamp(7.2rem, 10vw, 12rem);
}

.shell {
  display: grid;
  gap: 2.8rem;
  padding: 3.2rem;
  border-radius: .8rem;
  background: radial-gradient(circle at top right, rgba($color-accent, 0.32), transparent 28%),
    linear-gradient(145deg, #153d3a 0%, #0a2422 100%);
}

.bottom {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(34rem, 0.95fr);
  gap: 2rem;
  align-items: start;
}

.mapCard {
  display: grid;
  min-height: 100%;
  padding: 2.4rem;
  border-radius: .8rem;
  border: .1rem solid rgb(255 250 246 / 12%);
  background: rgb(255 250 246 / 6%);
  gap: 1.8rem;
}

.mapLabel,
.mapText {
  margin: 0;
}

.mapLabel {
  text-transform: uppercase;

  @include text(l4);

  letter-spacing: 0.16em;
  color: rgb(255 250 246 / 68%);
}

.mapText {
  max-width: 44rem;

  @include text(p2);

  color: rgb(255 250 246 / 82%);
}

.mapVisual {
  position: relative;
  overflow: hidden;
  min-height: 28rem;
  border-radius: .8rem;
  background: linear-gradient(135deg, rgb(255 255 255 / 8%), rgb(255 255 255 / 2%));
}

.mapVisual span {
  position: absolute;
  border-radius: .8rem;
}

.mapVisual span:nth-child(1) {
  inset: 18% 20% auto;
  height: .1rem;
  background: rgb(255 250 246 / 18%);
  box-shadow: 0 4.4rem 0 rgb(255 250 246 / 14%),
    0 8.8rem 0 rgb(255 250 246 / 12%),
    0 13.2rem 0 rgb(255 250 246 / 10%);
}

.mapVisual span:nth-child(2) {
  top: 18%;
  bottom: 16%;
  left: 28%;
  width: .1rem;
  background: rgb(255 250 246 / 18%);
  box-shadow: 5.6rem 0 0 rgb(255 250 246 / 12%),
    11.2rem 0 0 rgb(255 250 246 / 10%);
}

.mapVisual span:nth-child(3) {
  top: 42%;
  left: 48%;
  width: 2.2rem;
  height: 2.2rem;
  background: radial-gradient(circle, #fff8f2 10%, $color-accent 55%, rgba($color-accent, 0) 72%);
  box-shadow: 0 0 0 1.4rem rgba($color-accent, 0.12);
}

.bottom {
  @include respond-to(tablet-medium) {
    grid-template-columns: 1fr;
  }
}

.shell {
  @include respond-to(mobile) {
    padding: 1.6rem;
    border-radius: .8rem;
    gap: 2rem;
  }
}

.mapCard {
  @include respond-to(mobile) {
    padding: 1.6rem;
    border-radius: .8rem;
  }
}

.mapVisual {
  @include respond-to(mobile) {
    min-height: 20rem;
    border-radius: .8rem;
  }
}

.mapText {
  @include respond-to(mobile) {
    @include text(p3);
  }
}
</style>
