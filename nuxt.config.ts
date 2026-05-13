import svgLoader from "vite-svg-loader";

export default defineNuxtConfig({
  compatibilityDate: "2026-05-04",
  devtools: { enabled: true },
  ssr: true,
  css: [
    "swiper/css",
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
      title: "Fortuna Dance Studio",
      meta: [
        {
          name: "description",
          content: "Танцевальная студия с современными направлениями, сильной командой и атмосферой движения."
        },
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1"
        }
      ],
      htmlAttrs: {
        lang: "ru"
      }
    }
  }
});
