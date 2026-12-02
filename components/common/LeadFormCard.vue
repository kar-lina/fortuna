<script setup lang="ts">
// #region Imports
import type { FormContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: FormContent;
  compact?: boolean;
}>();
// #endregion
</script>

<template>
  <div :id="content.anchorId" :class="[$style.LeadFormCard, [$style.card, compact ? $style.compact : null]]">
    <p :class="$style.badge">Связаться со студией</p>
    <h3 :class="$style.title">Поможем выбрать занятие</h3>
    <p :class="$style.description">Ответим на вопросы о направлениях и расписании.</p>

    <p :class="$style.disclaimer">Свяжитесь с нами, чтобы подобрать группу и время занятия.</p>
    <a :class="$style.contact" href="tel:+79493217077">Позвонить в студию</a>
  </div>
</template>

<style module lang="scss">
.LeadFormCard {
  --component-root: 1;
}

.card {
  display: grid;
  padding: 2.8rem;
  border-radius: .8rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: rgb(255 252 248 / 92%);
  gap: 1.6rem;
  box-shadow: 0 2.8rem 9rem rgb(43 26 11 / 12%);
}

.compact {
  background: rgb(255 255 255 / 96%);
}

.badge {
  margin: 0;
  text-transform: uppercase;

  @include text(l4);

  letter-spacing: 0.16em;
  color: $color-muted;
}

.title {
  margin: 0;

  @include text(h3);
}

.description {
  margin: 0;

  @include text(p2);

  color: rgba($color-text, 0.76);
}

.field {
  display: grid;
  gap: .8rem;
}

.label {
  @include text(l3);

  color: rgba($color-text, 0.78);
}

.input {
  min-height: 5.2rem;
  padding: 0 1.6rem;
  border-radius: 1.6rem;
  border: .1rem solid rgba($color-text, 0.1);
  background: rgb(255 255 255 / 90%);
  outline: none;
  color: $color-text;
}

.input:focus {
  border-color: rgba($color-accent, 0.42);
  box-shadow: 0 0 0 .4rem rgba($color-accent, 0.12);
}

.disclaimer {
  margin: 0;

  @include text(p3);

  color: rgba($color-text, 0.62);
}

.contact {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 5rem;
  padding: 1.2rem 2rem;
  border-radius: .8rem;
  background: $color-text;
  text-decoration: none;
  color: #fff;
}

.card {
  @include respond-to(mobile) {
    padding: 2rem;
    border-radius: .8rem;
  }
}

.title {
  @include respond-to(mobile) {
    @include text(h4);
  }
}

.description,
  .disclaimer {
  @include respond-to(mobile) {
    @include text(p3);
  }
}

.input {
  @include respond-to(mobile) {
    min-height: 4.8rem;
    border-radius: 1.4rem;
  }
}
</style>
