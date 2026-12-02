<script setup lang="ts">
// #region Imports
import JourneyLine from "@/components/common/JourneyLine.vue";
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
import VideoSection from "@/components/pages/home/VideoSection.vue";
import type { HomePageContent } from "@/types/home";
// #endregion

// #region Data
const content = pageContent as HomePageContent;
const pageElement = ref<HTMLElement | null>(null);
let sectionObserver: IntersectionObserver | undefined;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("section-reveal-visible");
        sectionObserver?.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  pageElement.value?.querySelectorAll("section.section > .container").forEach((element) => sectionObserver?.observe(element));
});

onBeforeUnmount(() => sectionObserver?.disconnect());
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
  <div ref="pageElement" :class="$style.page">
    <JourneyLine :class="$style.journeyLayer" />
    <SiteHeader :content="content.header" />
    <HeroSection :content="content.hero" />
    <RecruitmentSection :content="content.recruitment" />
    <AboutSection :content="content.about" />
    <FirstVisitSection :content="content.firstVisit" />
    <ProgramsSection :content="content.programs" />
    <TeachersSection :content="content.teachers" />
    <ClubLifeSection :content="content.clubLife" />
    <VideoSection />
    <OffersSection :content="content.offers" />
    <!-- <RentSection :content="content.rent" /> -->
    <ContactsSection :content="content.contacts" />
    <section data-journey-end :class="$style.finale">
      <div class="container">
        <p :class="$style.finaleLabel">ТВОЙ ПУТЬ В FORTUNA</p>
        <h2>Танцуй свободно.<br><em>Чувствуй себя собой.</em></h2>
        <a href="#contacts">Начать танцевать</a>
      </div>
    </section>
    <SiteFooter :content="content.footer" />
  </div>
</template>

<style module lang="scss">
.page {
  position: relative;
  min-height: 100vh;
  isolation: isolate;
}

.page > :not(.journeyLayer, header) {
  position: relative;
  z-index: 1;
}

.finale {
  padding: clamp(5rem, 8vw, 10rem) 0;
  text-align: center;
}

.finaleLabel {
  margin: 0 0 1.8rem;
  font-size: 1.2rem;
  letter-spacing: .16em;
  color: #024f4c;
}

.finale h2 {
  margin: 0;
  font-size: clamp(3.2rem, 5vw, 6.4rem);
  font-weight: 300;
  line-height: 1.1;
  letter-spacing: -.04em;
}

.finale h2 em {
  font-style: normal;
  color: #18817c;
}

.finale a {
  display: inline-flex;
  margin-top: 2.8rem;
  padding: 1.4rem 2rem;
  border-radius: .8rem;
  background: #024f4c;
  text-decoration: none;
  color: white;
}

.finale {
  @media (max-width: 719px) {
    padding: 5rem 0;
  }
}
</style>
