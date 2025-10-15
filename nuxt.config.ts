// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  // @ts-expect-error - module options typed via module augmentation at runtime
  tailwindcss: { viewer: false },
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt", "@nuxt/ui"],
});
