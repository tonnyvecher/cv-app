declare module "nuxt/shema" {
  interface NuxtConfig {
    /** @see https://github.com/nuxt-modules/tailwindcss */
    tailwindcss?: any;
  }
  interface NuxtOptions {
    tailwindcss?: any;
  }
}
export {};
