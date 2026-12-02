import svgLoader from "vite-svg-loader";

export default defineNuxtConfig({
  compatibilityDate: "2026-05-04",
  devtools: { enabled: true },
  ssr: true,
  runtimeConfig: {
    public: {
      // Set NUXT_PUBLIC_SITE_URL to the production URL when deploying to another domain.
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "https://fortuna-dance.ru"
    }
  },
  css: [
    "swiper/css",
    "swiper/css/effect-fade",
    "swiper/css/navigation",
    "swiper/css/pagination",
    "~/assets/scss/bundle.scss",
    "~/assets/scss/vendors.scss",
    "~/assets/scss/default.scss"
  ],
  modules: [],
  vite: {
    css: {
      modules: {
        localsConvention: "camelCaseOnly"
      },
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/assets/scss/shared" as *;'
        }
      }
    },
    plugins: [svgLoader()]
  },
  app: {
    head: {
      titleTemplate: "%s | Fortuna Dance Studio",
      meta: [
        {
          name: "description",
          content: "Танцевальная студия с современными направлениями, сильной командой и атмосферой движения. Бальные танцы в Донецке, латина, стнадрт. Латиноамерканская программа, европейская программа."
        },
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1"
        },
        {
          name: "format-detection",
          content: "telephone=yes"
        }
      ],
      htmlAttrs: {
        lang: "ru"
      }
    }
  }
});
