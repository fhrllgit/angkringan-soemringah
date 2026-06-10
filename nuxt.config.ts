export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],

  app: {
    head: {
      title: 'Angkringan Soemringah',
      htmlAttrs: { lang: 'id' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Angkringan Soemringah — Tempat ngobrol santai, minuman hangat, dan menu angkringan autentik di Kudus.',
        },
        { property: 'og:title', content: 'Angkringan Soemringah' },
        { property: 'og:description', content: 'Tempat ngobrol santai dengan menu angkringan autentik.' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap',
        },
      ],
    },
  },

  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-05-15',
})
