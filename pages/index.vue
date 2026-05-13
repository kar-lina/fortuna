<script setup lang="ts">
// #region Imports
import pageContent from "@/content/home-page.json";
import SiteFooter from "@/components/layout/footer/SiteFooter.vue";
import SiteHeader from "@/components/layout/header/SiteHeader.vue";
import AboutSection from "@/components/pages/home/AboutSection.vue";
import ClubLifeSection from "@/components/pages/home/ClubLifeSection.vue";
import ContactsSection from "@/components/pages/home/ContactsSection.vue";
import FirstVisitSection from "@/components/pages/home/FirstVisitSection.vue";
import HeroSection from "@/components/pages/home/HeroSection.vue";
import OffersSection from "@/components/pages/home/OffersSection.vue";
import ProgramsSection from "@/components/pages/home/ProgramsSection.vue";
import TeachersSection from "@/components/pages/home/TeachersSection.vue";
import type { HomePageContent } from "@/types/home";
// #endregion

// #region Data
const content = pageContent as HomePageContent;

useSeoMeta({
  title: content.meta.title,
  description: content.meta.description,
  ogTitle: content.meta.title,
  ogDescription: content.meta.description
});
// #endregion
</script>

<template>
  <div :class="$style.page">
    <SiteHeader :content="content.header" />
    <HeroSection :content="content.hero" />
    <AboutSection :content="content.about" />
    <FirstVisitSection :content="content.firstVisit" />
    <ProgramsSection :content="content.programs" />
    <TeachersSection :content="content.teachers" />
    <ClubLifeSection :content="content.clubLife" />
    <OffersSection :content="content.offers" />
    <!-- <RentSection :content="content.rent" /> -->
    <ContactsSection :content="content.contacts" />
    <SiteFooter :content="content.footer" />
  </div>
</template>

<style module lang="scss">
.page {
  min-height: 100vh;
}
</style>
