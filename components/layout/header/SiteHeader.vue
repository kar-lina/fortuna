<script setup lang="ts">
// #region Imports
import StudioMark from "@/assets/icons/logo.svg";
import SocialLinks from "@/components/common/SocialLinks.vue";
import type { HeaderContent } from "@/types/home";
// #endregion

// #region Props
defineProps<{
  content: HeaderContent;
}>();
// #endregion

// #region Mobile menu
const isMenuOpen = ref(false);
const isHeaderCompact = ref(false);

const closeMenu = () => {
  isMenuOpen.value = false;
};

const updateHeaderCompact = () => {
  isHeaderCompact.value = window.scrollY > 24;
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") closeMenu();
};

watch(isMenuOpen, (isOpen) => {
  if (import.meta.server) {
    return;
  }

  document.body.classList.toggle("is-menu-open", isOpen);
});

onMounted(() => {
  updateHeaderCompact();
  window.addEventListener("scroll", updateHeaderCompact, { passive: true });
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.classList.remove("is-menu-open");
    window.removeEventListener("scroll", updateHeaderCompact);
    window.removeEventListener("keydown", onKeydown);
  }
});
// #endregion
</script>

<template>
  <header :class="[$style.SiteHeader, [$style.header, isHeaderCompact ? $style.headerCompact : null, isMenuOpen ? $style.headerOpen : null]]">
    <div class="container">
      <div :class="$style.bar">
        <a href="#" :class="$style.brand" aria-label="Fortuna — на главную">
          <StudioMark :class="$style.logo" />
          <span :class="$style.brandSubtitle">Танцевальная студия</span>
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

        <button
          :class="[$style.menuButton, isMenuOpen ? $style.menuButtonOpen : null]"
          type="button"
          :aria-expanded="isMenuOpen"
          aria-controls="site-mobile-menu"
          :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <Teleport to="body">
      <Transition name="menu-panel">
        <div
          v-if="isMenuOpen"
          id="site-mobile-menu"
          :class="$style.mobilePanel"
        >
          <nav :class="$style.mobileNav" aria-label="Мобильная навигация">
            <a
              v-for="(item, index) in content.navigation"
              :key="item.label"
              :href="item.href"
              :class="$style.mobileNavLink"
              @click="closeMenu"
            >
              <span :class="$style.navNumber">{{ String(index + 1).padStart(2, "0") }}</span>
              <span>{{ item.label }}</span>
            </a>
          </nav>

          <div :class="$style.mobileMeta">
            <a :href="content.phone.href" :class="$style.mobilePhone" @click="closeMenu">
              {{ content.phone.label }}
            </a>
            <a :href="content.cta.href" :class="$style.mobileCta" @click="closeMenu">
              {{ content.cta.label }}
            </a>
            <SocialLinks :items="content.socials" />
          </div>
        </div>
      </Transition>
      </Teleport>
    </div>
  </header>
</template>

<style module lang="scss">
.SiteHeader {
  --component-root: 1;
}

.header {
  position: sticky;
  top: 0;
  z-index: 10;
  width: 100%;
  backdrop-filter: blur(1.6rem);
  background: rgb(255 250 246 / 72%);
}

.headerOpen {
  background: #f6f9f4;
}

.bar {
  position: relative;
  z-index: 12;
  display: grid;
  align-items: center;
  padding: 1.6rem 0;
  grid-template-columns: auto 1fr auto;
  gap: 1.8rem;
}

.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  color: $color-text;
  gap: 0;
}

.logo {
  display: block;
  width: 15rem;
  height: auto;
}

.brandSubtitle {
  margin-top: .2rem;
  text-transform: uppercase;
  white-space: nowrap;
  font-size: .8rem;
  line-height: 1;
  letter-spacing: .14em;
  color: $color-accent-dark;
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

.menuButton {
  position: relative;
  display: none;
  align-items: center;
  justify-content: center;
  width: 4.8rem;
  height: 4.8rem;
  border-radius: 50%;
  border: .1rem solid rgba($color-text, 0.1);
  background: rgb(255 255 255 / 72%);
  color: $color-text;
  transition: background-color 180ms ease,
    border-color 180ms ease;
  cursor: pointer;
}

.menuButton span {
  position: absolute;
  width: 1.8rem;
  height: .2rem;
  border-radius: 99.9rem;
  background: $primary-default;
  transition: transform 180ms ease,
    opacity 180ms ease;
}

.menuButton span:nth-child(1) {
  transform: translateY(-.6rem);
}

.menuButton span:nth-child(3) {
  transform: translateY(.6rem);
}

.menuButtonOpen span:nth-child(1) {
  transform: rotate(45deg);
}

.menuButtonOpen span:nth-child(2) {
  opacity: 0;
}

.menuButtonOpen span:nth-child(3) {
  transform: rotate(-45deg);
}

.mobilePanel {
  position: fixed;
  inset: 0;
  z-index: 9;
  overflow: auto;
  display: none;
  align-content: center;
  height: 100svh;
  padding: 8rem max(2rem, calc((100vw - 128rem) / 2 + 1.6rem)) max(2rem, env(safe-area-inset-bottom));
  background: #f6f9f4;
}

.mobileNav {
  display: grid;
  gap: .4rem;
}

.mobileNavLink {
  display: grid;
  grid-template-columns: 2.8rem 1fr;
  align-items: center;
  min-height: 4.4rem;
  padding: .6rem 1.2rem;
  border-radius: 1rem;
  text-decoration: none;
  font-size: clamp(1.7rem, 2.5svh, 2.2rem);
  font-weight: 500;
  color: $color-text;
}

.mobileNavLink:hover, .mobileNavLink:focus-visible {
  background: rgba($color-accent, .1);
}

.navNumber {
  font-size: 1.1rem;
  letter-spacing: .05em;
  color: $color-accent;
}

.mobileMeta {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 1.2rem 1.6rem;
  margin-top: 2rem;
  padding: 1.8rem 1rem 0;
  border-top: .1rem solid rgba($color-accent-dark, .18);
}

.mobilePhone {
  text-decoration: none;
  font-size: 1.6rem;
  font-weight: 500;
  color: $color-accent-dark;
}

.mobileCta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 4.8rem;
  padding: 0 2rem;
  border-radius: .8rem;
  background: $color-accent-dark;
  text-decoration: none;
  font-size: 1.4rem;
  font-weight: 500;
  color: $color-surface;
}

.header {
  @include respond-to(tablet) {
    transition: padding 220ms ease;
  }
}

.bar {
  @include respond-to(tablet) {
    border: none;
    transition: padding 220ms ease,
      border-radius 220ms ease,
      background-color 220ms ease;
    grid-template-columns: 1fr auto;
    gap: 1.2rem;
  }
}

.nav,
  .meta {
  @include respond-to(tablet) {
    display: none;
  }
}

.menuButton {
  @include respond-to(tablet) {
    display: flex;
  }
}

.mobilePanel {
  @include respond-to(tablet) {
    display: grid;
  }
}

.brandText strong {
  @include respond-to(tablet) {
    letter-spacing: 0.18em;
  }
}

.headerCompact {
  @include respond-to(tablet) {
    padding: 0;
  }
}

.headerCompact .bar {
  @include respond-to(tablet) {
    padding: 1rem 0;
    border-radius: 0;
    border-right: 0;
    border-left: 0;
    background: transparent;
  }
}

.headerCompact .menuButton {
  @include respond-to(tablet) {
    width: 4.2rem;
    height: 4.2rem;
  }
}

.header {
  @include respond-to(mobile) {
    border-bottom: .1rem solid rgba($color-accent-dark, .1);
    background: $color-surface;
  }
}

.headerOpen {
  @include respond-to(mobile) {
    border-bottom-color: transparent;
    background: #f6f9f4;
  }
}

.headerCompact .bar {
  @include respond-to(mobile) {
    padding: .6rem 0;
  }
}

.headerCompact .menuButton {
  @include respond-to(mobile) {
    width: 4.4rem;
    height: 4.4rem;
  }
}

.bar {
  @include respond-to(mobile) {
    min-height: 6rem;
    padding: .6rem 0;
    border-radius: 0;
  }
}

.brand {
  @include respond-to(mobile) {
    width: max-content;
    min-width: 0;
    height: 5.2rem;
  }
}

.logo {
  @include respond-to(mobile) {
    display: block;
    width: 13.5rem;
    height: auto;
  }
}

.brandSubtitle {
  @include respond-to(mobile) {
    font-size: .7rem;
  }
}

.brandText {
  @include respond-to(mobile) {
    min-width: 0;
  }
}

.brandText strong {
  @include respond-to(mobile) {
    @include text(l3-regular);
  }
}

.brandText small {
  @include respond-to(mobile) {
    @include text(l5);

    letter-spacing: 0.12em;
  }
}

.menuButton {
  @include respond-to(mobile) {
    width: 4.4rem;
    height: 4.4rem;
    border: 0;
    background: $color-accent-dark;
  }
}

.menuButton span {
  @include respond-to(mobile) {
    background: white;
  }
}

.mobilePanel {
  @include respond-to(mobile) {
    padding: 7rem 1.6rem max(1.2rem, env(safe-area-inset-bottom));
  }
}

.mobileNavLink {
  @include respond-to(mobile) {
    padding: .5rem 1rem;
  }
}

.mobilePanel {
  @media (max-height: 680px) {
    align-content: start;
  }
}

.mobileNavLink {
  @media (max-height: 680px) {
    min-height: 4rem;
    font-size: 1.6rem;
  }
}

.mobileMeta {
  @media (max-height: 680px) {
    gap: .8rem;
    margin-top: .8rem;
    padding: 1.2rem 1rem 0;
  }
}
</style>
