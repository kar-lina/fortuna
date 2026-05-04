<script setup lang="ts">
import StudioMark from "@/assets/icons/studio-mark.svg";
import ActionLink from "@/components/ui/ActionLink.vue";
import SocialLinks from "@/components/ui/SocialLinks.vue";
import type { HeaderContent } from "@/types/home";

defineProps<{
  content: HeaderContent;
}>();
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
          <a :href="content.scheduleLink.href" :class="$style.metaLink">{{ content.scheduleLink.label }}</a>
          <a :href="content.phone.href" :class="$style.phone">{{ content.phone.label }}</a>
          <SocialLinks :items="content.socials" />
          <ActionLink :action="content.cta" />
        </div>
      </div>
    </div>
  </header>
</template>

<style module lang="scss">
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 14px 0;
  backdrop-filter: blur(16px);
}

.bar {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 18px;
  align-items: center;
  padding: 16px 20px;
  border: 1px solid rgba($color-text, 0.08);
  border-radius: 26px;
  background: rgba(255, 250, 246, 0.72);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: $color-text;
  text-decoration: none;
}

.logo {
  width: 32px;
  height: 32px;
}

.brandText {
  display: grid;
  gap: 2px;
}

.brandText strong {
  font-size: 0.96rem;
  letter-spacing: 0.22em;
}

.brandText small {
  color: $color-muted;
  font-size: 0.74rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 18px;
}

.navLink,
.metaLink,
.phone {
  color: $color-text;
  text-decoration: none;
  font-size: 0.94rem;
}

.navLink {
  position: relative;
  padding-bottom: 2px;
}

.navLink::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: 0;
  height: 1px;
  background: currentColor;
  transition: width 180ms ease;
}

.navLink:hover::after {
  left: 0;
  right: auto;
  width: 100%;
}

.meta {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 14px;
}

.metaLink {
  color: $color-muted;
}

.phone {
  font-weight: 700;
}

@media (max-width: 1180px) {
  .bar {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .meta {
    justify-content: center;
  }
}

@media (max-width: 720px) {
  .bar {
    padding: 18px 16px;
  }

  .nav {
    gap: 12px 16px;
  }

  .navLink,
  .metaLink,
  .phone {
    font-size: 0.88rem;
  }
}
</style>
