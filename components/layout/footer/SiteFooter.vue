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
  padding: 0 0 40px;
}

.inner {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) auto auto;
  gap: 22px;
  padding: 24px 0 0;
  border-top: 1px solid rgba($color-text, 0.08);
}

.brandWrap {
  display: grid;
  gap: 14px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.logo {
  width: 30px;
  height: 30px;
}

.brand strong,
.brand small {
  display: block;
}

.brand strong {
  letter-spacing: 0.18em;
}

.brand small {
  color: $color-muted;
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.text,
.copy {
  margin: 0;
  color: rgba($color-text, 0.72);
  line-height: 1.65;
}

.links {
  display: flex;
  flex-wrap: wrap;
  align-content: start;
  gap: 10px 18px;
}

.link {
  color: $color-text;
  text-decoration: none;
}

.meta {
  display: grid;
  justify-items: end;
  gap: 14px;
}

@media (max-width: 980px) {
  .inner {
    grid-template-columns: 1fr;
  }

  .meta {
    justify-items: start;
  }
}
</style>
