<script setup lang="ts">
import ActionLink from "@/components/common/ActionLink.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
import type { RecruitmentContent } from "@/types/home";

defineProps<{
  content: RecruitmentContent;
}>();
</script>

<template>
  <section :id="content.id" class="section">
    <div class="container">
      <div :class="$style.layout">
        <SectionHeading
          :label="content.label"
          :title="content.title"
          :description="content.description"
          tone="light"
        />

        <div :class="$style.side">
          <ul :class="$style.list">
            <li v-for="item in content.details" :key="item">{{ item }}</li>
          </ul>
          <ActionLink :action="content.action" />
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(30rem, .8fr);
  align-items: end;
  padding: clamp(2.4rem, 5vw, 5.6rem);
  border-radius: 3.6rem;
  background:
    radial-gradient(circle at 100% 0, rgba($color-accent, .5), transparent 38%),
    linear-gradient(135deg, #211c19 0%, #100e0d 100%);
  gap: 3.2rem;
}

.side {
  display: grid;
  gap: 2.4rem;
}

.list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
  gap: 1.2rem;
}

.list li {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  color: rgb(255 250 246 / 86%);

  @include text(p2);
}

.list li::before {
  width: .8rem;
  height: .8rem;
  border-radius: 50%;
  background: $color-accent;
  box-shadow: 0 0 0 .5rem rgba($color-accent, .16);
  content: "";
}

.side :global(a) {
  width: max-content;
  background: $color-accent;
  color: $color-text;
}

@include respond-to(tablet-medium) {
  .layout {
    grid-template-columns: 1fr;
    align-items: start;
  }
}

@include respond-to(mobile) {
  .layout {
    padding: 2.4rem;
    border-radius: 2.4rem;
    gap: 2.4rem;
  }

  .list li {
    @include text(p3);
  }

  .side :global(a) {
    width: 100%;
  }
}
</style>
