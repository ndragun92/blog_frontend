const name = 'blog_frontend'

export default defineNuxtConfig({
  modules: ['@vite-pwa/nuxt'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: name,
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/icon.png', sizes: '512x512' },
      ],
    },
  },
  compatibilityDate: '2026-12-20',
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name,
      short_name: name,
      lang: 'en',
      theme_color: '#ffffff',
      background_color: '#ffffff',
      display: 'standalone',
      start_url: '/?standalone=true',
      icons: [{ src: 'icon.png', sizes: '512x512', type: 'image/png' }],
    },
    generateSW: {
      // Pages are rendered by the server, so there is no HTML file to fall back to
      navigateFallback: null,
      // Keep the last seen pages available offline
      runtimeCaching: [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: { cacheName: 'pages' },
        },
      ],
    },
  },
})
