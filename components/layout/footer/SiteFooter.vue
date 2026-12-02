<script setup lang="ts">
// #region Imports
import StudioMark from "@/assets/icons/logo.svg";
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
  <footer :class="[$style.SiteFooter, $style.footer]">
    <div class="container">
      <div :class="$style.inner">
        <div :class="$style.brandWrap">
          <a href="#" :class="$style.brand" aria-label="Fortuna — на главную">
            <StudioMark :class="$style.logo" aria-hidden="true" />
            <span :class="$style.brandSubtitle">Танцевальная студия</span>
          </a>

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
          <SocialLinks :items="content.socials" />
        </div>
        <section :class="$style.legal" aria-label="Реквизиты исполнителя">
          <p :class="$style.legalHeading">Реквизиты исполнителя</p>
          <div :class="$style.legalDetails">
            <span>{{ content.legal.name }}</span>
            <span>ИНН {{ content.legal.inn }}</span>
            <span>ОГРНИП {{ content.legal.ogrnip }}</span>
            <span>Email: {{ content.legal.email }}</span>
          </div>
        </section>
        <p :class="$style.copy">{{ content.copyright }}</p>
      </div>
    </div>
  </footer>
</template>

<style module lang="scss">
.SiteFooter {
  --component-root: 1;
}

.footer {
  padding: 0 0 4rem;
}

.inner {
  display: grid;
  grid-template-columns: minmax(20rem, 1fr) minmax(0, 2fr) auto;
  grid-template-areas: "brand nav social"
    "legal legal copy";
  align-items: start;
  gap: 2.8rem 3.2rem;
  padding: 3.2rem 0 0;
  border-top: .1rem solid rgba($color-text, 0.08);
}

.brandWrap {
  grid-area: brand;
  display: grid;
  justify-items: start;
  gap: 1.4rem;
}

.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 15rem;
  gap: .2rem;
  text-decoration: none;
}

.logo {
  display: block;
  width: 100%;
  height: auto;
}

.brandSubtitle {
  text-transform: uppercase;
  white-space: nowrap;
  font-size: .8rem;
  line-height: 1;
  letter-spacing: .14em;
  color: $color-accent-dark;
}

.text,
.copy {
  margin: 0;
  font-size: 1.4rem;
  line-height: 1.5;
  color: rgba($color-text, 0.72);
}

.links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  min-height: 4.2rem;
  grid-area: nav;
  gap: 1rem 1.8rem;
}

.link {
  text-decoration: none;
  color: $color-text;
}

.meta {
  grid-area: social;
  display: grid;
  justify-items: end;
  gap: 1.4rem;
}

.legal {
  grid-area: legal;
  display: grid;
  gap: .8rem;
  font-size: 1.3rem;
  line-height: 1.5;
  color: rgba($color-text, .7);
}

.legalHeading {
  margin: 0;
  font-weight: 500;
  color: $color-text;
}

.legalDetails {
  display: flex;
  flex-wrap: wrap;
  gap: .6rem 2rem;
}

.copy {
  grid-area: copy;
  align-self: end;
  text-align: right;
}

.inner {
  @include respond-to(tablet-medium) {
    grid-template-columns: 1fr;
    grid-template-areas: "brand" "nav" "social" "legal" "copy";
    gap: 2rem;
  }
}

.meta {
  @include respond-to(tablet-medium) {
    justify-items: start;
  }
}

.links {
  @include respond-to(tablet-medium) {
    min-height: 0;
  }
}

.copy {
  @include respond-to(tablet-medium) {
    text-align: left;
  }
}
</style>
