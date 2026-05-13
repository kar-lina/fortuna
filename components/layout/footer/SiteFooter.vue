<script setup lang="ts">
// #region Imports
import StudioMark from "@/assets/icons/studio-mark.svg";
import SocialLinks from "@/components/common/SocialLinks.vue";
import type { FooterContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: FooterContent;
}>();
// #endregion
</script>

<template>
  <footer :class="$style.footer">
    <div class="container">
      <div :class="$style.inner">
        <div :class="$style.brandWrap">
          <div :class="$style.brand">
            <StudioMark :class="$style.logo" />
            <span>
              <strong>{{ content.brand.title }}</strong>
              <small>{{ content.brand.subtitle }}</small>
            </span>
          </div>

          <p :class="$style.text">{{ content.text }}</p>
        </div>

        <nav :class="$style.links" aria-label="Нижняя навигация">
          <a
            v-for="item in content.links"
            :key="item.label"
            :href="item.href"
            :class="$style.link"
          >
            {{ item.label }}
          </a>
        </nav>

        <div :class="$style.meta">
          <SocialLinks :items="content.socials" inverted />
          <p :class="$style.copy">{{ content.copyright }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style module lang="scss">
.footer {
  padding: 0 0 4rem;
}

.inner {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) auto auto;
  gap: 2.2rem;
  padding: 2.4rem 0 0;
  border-top: .1rem solid rgba($color-text, 0.08);
}

.brandWrap {
  display: grid;
  gap: 1.4rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 1.2rem;
}

.logo {
  width: 3rem;
  height: 3rem;
}

.brand strong,
.brand small {
  display: block;
}

.brand strong {
  letter-spacing: 0.18em;
}

.brand small {
  text-transform: uppercase;

  @include text(l4);

  letter-spacing: 0.16em;
  color: $color-muted;
}

.text,
.copy {
  margin: 0;

  @include text(p2);

  color: rgba($color-text, 0.72);
}

.links {
  display: flex;
  align-content: start;
  flex-wrap: wrap;
  gap: 1rem 1.8rem;
}

.link {
  text-decoration: none;
  color: $color-text;
}

.meta {
  display: grid;
  justify-items: end;
  gap: 1.4rem;
}

@include respond-to(tablet-medium) {
  .inner {
    grid-template-columns: 1fr;
  }

  .meta {
    justify-items: start;
  }
}
</style>
