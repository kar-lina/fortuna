<script setup lang="ts">
import pageContent from "@/content/home-page.json";
import AboutSection from "@/components/home/AboutSection.vue";
import ContactsSection from "@/components/home/ContactsSection.vue";
import HeroSection from "@/components/home/HeroSection.vue";
import OffersSection from "@/components/home/OffersSection.vue";
import ProgramsSection from "@/components/home/ProgramsSection.vue";
import RentSection from "@/components/home/RentSection.vue";
import SiteFooter from "@/components/home/SiteFooter.vue";
import SiteHeader from "@/components/home/SiteHeader.vue";
import TeachersSection from "@/components/home/TeachersSection.vue";
import type { HomePageContent } from "@/types/home";

const content = pageContent as HomePageContent;

useSeoMeta({
  title: content.meta.title,
  description: content.meta.description,
  ogTitle: content.meta.title,
  ogDescription: content.meta.description
});
</script>

<template>
  <div :class="$style.page">
    <SiteHeader :content="content.header" />
    <HeroSection :content="content.hero" />
    <AboutSection :content="content.about" />
    <ProgramsSection :content="content.programs" />
    <TeachersSection :content="content.teachers" />
    <OffersSection :content="content.offers" />
    <RentSection :content="content.rent" />
    <ContactsSection :content="content.contacts" />
    <SiteFooter :content="content.footer" />
  </div>
</template>

<style module lang="scss">
.page {
  min-height: 100vh;
}
</style>
