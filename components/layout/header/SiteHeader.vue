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

watch(isMenuOpen, (isOpen) => {
  if (import.meta.server) {
    return;
  }

  document.body.classList.toggle("is-menu-open", isOpen);
});

onMounted(() => {
  updateHeaderCompact();
  window.addEventListener("scroll", updateHeaderCompact, { passive: true });
});

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.classList.remove("is-menu-open");
    window.removeEventListener("scroll", updateHeaderCompact);
  }
});
// #endregion
</script>

<template>
  <header :class="[$style.header, isHeaderCompact ? $style.headerCompact : null]">
    <div class="container">
      <div :class="$style.bar">
        <a href="#" :class="$style.brand">
          <StudioMark :class="$style.logo" />
          <!-- <span :class="$style.brandText">
            <strong>{{ content.brand.title }}</strong>
            <small>{{ content.brand.subtitle }}</small>
          </span> -->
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

      <Transition name="menu-panel">
        <div
          v-if="isMenuOpen"
          id="site-mobile-menu"
          :class="$style.mobilePanel"
        >
          <nav :class="$style.mobileNav" aria-label="Мобильная навигация">
            <a
              v-for="item in content.navigation"
              :key="item.label"
              :href="item.href"
              :class="$style.mobileNavLink"
              @click="closeMenu"
            >
              {{ item.label }}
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
    </div>
  </header>
</template>

<style module lang="scss">
.header {
  position: fixed;
  top: 0;
  z-index: 10;
  width: 100%;
  backdrop-filter: blur(1.6rem);
  background: rgb(255 250 246 / 72%);
}

.bar {
  position: relative;
  z-index: 12;
  display: grid;
  align-items: center;
  padding: 1.6rem 2rem;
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
  width: 20.2rem;
  height: 6.2rem;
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
  transition:
    background-color 180ms ease,
    border-color 180ms ease;
  cursor: pointer;
}

.menuButton span {
  position: absolute;
  width: 1.8rem;
  height: .2rem;
  border-radius: 99.9rem;
  background: $primary-default;
  transition:
    transform 180ms ease,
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
  z-index: 11;
  overflow: auto;
  display: none;
  align-content: start;
  min-height: 100svh;
  padding: 12rem max(1.6rem, calc((100vw - 128rem) / 2 + 1.6rem)) 3.2rem;
  background:
    radial-gradient(circle at top right, rgba($color-accent, 0.24), transparent 34%),
    linear-gradient(180deg, $color-surface 0%, #fff6ef 100%);
}

.mobileNav {
  display: grid;
  gap: 0;
}

.mobileNavLink {
  padding: 1.8rem 0;
  border-bottom: .1rem solid rgba($color-text, 0.08);
  text-decoration: none;

  @include text(h3);

  color: $color-text;
}

.mobileMeta {
  display: grid;
  justify-items: start;
  gap: 1.8rem;
  margin-top: 3.2rem;
}

.mobilePhone {
  text-decoration: none;

  @include text(l2-regular);

  color: $color-accent-dark;
}

.mobileCta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 4.8rem;
  padding: 0 2rem;
  border-radius: 99.9rem;
  background: $color-text;
  text-decoration: none;

  @include text(l2-regular);

  color: $color-surface;
}

@include respond-to(tablet) {
  .header {
    transition: padding 220ms ease;
  }

  .bar {
    border: none;
    transition:
      padding 220ms ease,
      border-radius 220ms ease,
      background-color 220ms ease;
    grid-template-columns: 1fr auto;
    gap: 1.2rem;
  }

  .nav,
  .meta {
    display: none;
  }

  .menuButton {
    display: flex;
  }

  .mobilePanel {
    display: grid;
  }

  .brandText strong {
    letter-spacing: 0.18em;
  }

  .headerCompact {
    padding: 0;
  }

  .headerCompact :global(.container) {
    width: 100%;
  }

  .headerCompact .bar {
    padding: 1rem 2rem;
    border-radius: 0;
    border-right: 0;
    border-left: 0;
    background: rgb(255 250 246 / 92%);
  }

  .headerCompact .menuButton {
    width: 4.2rem;
    height: 4.2rem;
  }
}

@include respond-to(mobile) {
  .header {
    padding: 1rem 0;
  }

  .headerCompact .bar {
    padding: .8rem 1.2rem;
  }

  .headerCompact .menuButton {
    width: 4rem;
    height: 4rem;
  }

  .bar {
    padding: 1rem 1.2rem;
    border-radius: 2rem;
  }

  .brand {
    min-width: 0;
    gap: .8rem;
  }

  .logo {
    width: 2.8rem;
    height: 2.8rem;
  }

  .brandText {
    min-width: 0;
  }

  .brandText strong {
    @include text(l3-regular);
  }

  .brandText small {
    @include text(l5);

    letter-spacing: 0.12em;
  }

  .menuButton {
    width: 4.4rem;
    height: 4.4rem;
  }

  .mobilePanel {
    padding: 10rem 3rem 2.4rem;
  }

  .mobileNavLink {
    padding: 1.5rem 0;

    @include text(h4);
  }
}
</style>
