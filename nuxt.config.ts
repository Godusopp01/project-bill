import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  ssr: true,
  nitro: {
    preset: 'netlify'
  },
  devtools: { enabled: true },
  css: ['../assets/css/main.css'],

  modules: [
    '@pinia/nuxt', 
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  modules: [
    '@pinia/nuxt',
  ],
});