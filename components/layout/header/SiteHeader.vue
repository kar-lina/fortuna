<script setup lang="ts">
// #region Imports
import StudioMark from "@/assets/icons/studio-mark.svg";
import SocialLinks from "@/components/common/SocialLinks.vue";
import type { HeaderContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: HeaderContent;
}>();
// #endregion
</script>

<template>
  <header :class="$style.header">
    <div class="container">
      <div :class="$style.bar">
        <a href="#" :class="$style.brand">
          <StudioMark :class="$style.logo" />
          <span :class="$style.brandText">
            <strong>{{ content.brand.title }}</strong>
            <small>{{ content.brand.subtitle }}</small>
          </span>
        </a>

        <nav :class="$style.nav" aria-label="Основная навигация">
          <a
            v-for="item in content.navigation"
            :key="item.label"
            :href="item.href"
            :class="$style.navLink"
          >
            {{ item.label }}
          </a>
        </nav>

        <div :class="$style.meta">
          <a :href="content.phone.href" :class="$style.phone">{{ content.phone.label }}</a>
          <SocialLinks :items="content.socials" />
        </div>
      </div>
    </div>
  </header>
</template>

<style module lang="scss">
.header {
  position: fixed;
  top: 0;
  z-index: 10;
  width: 100%;
  padding: 1.4rem 0;
  backdrop-filter: blur(1.6rem);
}

.bar {
  display: grid;
  align-items: center;
  padding: 1.6rem 2rem;
  border-radius: 2.6rem;
  border: .1rem solid rgba($color-text, 0.08);
  background: rgb(255 250 246 / 72%);
  grid-template-columns: auto 1fr auto;
  gap: 1.8rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  color: $color-text;
  gap: 1.2rem;
}

.logo {
  width: 3.2rem;
  height: 3.2rem;
}

.brandText {
  display: grid;
  gap: .2rem;
}

.brandText strong {
  @include text(l2-regular);

  letter-spacing: 0.22em;
}

.brandText small {
  text-transform: uppercase;

  @include text(l4);

  letter-spacing: 0.16em;
  color: $color-muted;
}

.nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.8rem;
}

.navLink,
.metaLink,
.phone {
  text-decoration: none;

  @include text(l2);

  color: $color-accent-dark;
}

.navLink {
  position: relative;
  padding-bottom: .2rem;
}

.navLink:after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: 0;
  height: .1rem;
  background: currentcolor;
  transition: width 180ms ease;
}

.navLink:hover:after {
  right: auto;
  left: 0;
  width: 100%;
}

.meta {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 1.4rem;
}

.metaLink {
  color: $color-muted;
}

.phone {
  font-weight: 700;
}

@include respond-to(mobile) {
  .bar {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .meta {
    justify-content: center;
  }
}

@include respond-to(mobile) {
  .bar {
    padding: 1.8rem 1.6rem;
  }

  .nav {
    gap: 1.2rem 1.6rem;
  }

  .navLink,
  .metaLink,
  .phone {
    @include text(l3);
  }
}
</style>
