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
import RecruitmentSection from "@/components/pages/home/RecruitmentSection.vue";
import TeachersSection from "@/components/pages/home/TeachersSection.vue";
import type { HomePageContent } from "@/types/home";
// #endregion

// #region Data
const content = pageContent as HomePageContent;
const { public: publicConfig } = useRuntimeConfig();
const siteUrl = publicConfig.siteUrl.replace(/\/$/, "");
const canonicalUrl = `${siteUrl}/`;
const imageUrl = `${siteUrl}/img/hero.jpg`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "DanceSchool",
      "@id": `${siteUrl}/#organization`,
      name: "Fortuna Dance Studio",
      alternateName: "Студия танца «Фортуна»",
      url: canonicalUrl,
      image: imageUrl,
      telephone: "+79493217077",
      email: "hello@fortuna-dance.ru",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ул. Кобозева, 52",
        addressLocality: "Донецк"
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "21:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday"],
          opens: "10:00",
          closes: "21:00"
        }
      ],
      sameAs: ["https://t.me/fortuna_dance", "https://vk.com/fortuna_dance"]
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: canonicalUrl,
      name: "Fortuna Dance Studio",
      inLanguage: "ru-RU",
      publisher: {
        "@id": `${siteUrl}/#organization`
      }
    }
  ]
};

useSeoMeta({
  title: content.meta.title,
  description: content.meta.description,
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  ogTitle: content.meta.title,
  ogDescription: content.meta.description,
  ogType: "website",
  ogUrl: canonicalUrl,
  ogImage: imageUrl,
  ogImageAlt: "Студия танца «Фортуна» в Донецке",
  ogLocale: "ru_RU",
  twitterCard: "summary_large_image",
  twitterTitle: content.meta.title,
  twitterDescription: content.meta.description,
  twitterImage: imageUrl
});

useHead({
  link: [{ rel: "canonical", href: canonicalUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(organizationSchema)
    }
  ]
});
// #endregion
</script>

<template>
  <div :class="$style.page">
    <SiteHeader :content="content.header" />
    <HeroSection :content="content.hero" />
    <RecruitmentSection :content="content.recruitment" />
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
