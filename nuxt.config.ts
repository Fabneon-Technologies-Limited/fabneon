// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: [
    '@nuxtjs/color-mode',
    '@pinia/nuxt',
    'nuxt-security',
    '@nuxtjs/sitemap',
  ],

  site: {
    url: 'https://fabneon.com',
    name: 'Fabneon Technologies Limited',
  },

  sitemap: {
    sources: [
      '/api/__sitemap__/urls'
    ],
    exclude: [
      '/admin/**',
      '/admin',
      '/proposal/**',
      '/proposal',
      '/demo'
    ]
  },

  routeRules: {
    '/admin/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/proposal/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/demo': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
  },

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    dataValue: 'theme',
    classPrefix: '',
    classSuffix: '',
    storageKey: 'fabneon-theme',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Fabneon Technologies Limited | Custom Software & AI Company in Rajshahi & Bangladesh',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Empowering Businesses Through Intelligent Software and AI Innovation. Fabneon Technologies Limited builds custom enterprise software, bespoke web & mobile applications, tailored ERPs, and applied AI systems alongside proprietary SaaS products (FabPharma, RepairSoft) in Bangladesh.' },
        { name: 'author', content: 'Fabneon Technologies Limited' },
        { name: 'publisher', content: 'Fabneon Technologies Limited' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'geo.region', content: 'BD-54' },
        { name: 'geo.placename', content: 'Rajshahi, Bangladesh' },
        { name: 'geo.position', content: '24.3745;88.6042' },
        { name: 'ICBM', content: '24.3745, 88.6042' },
        { name: 'theme-color', content: '#00A3C4' },
        { property: 'og:site_name', content: 'Fabneon Technologies Limited' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en_US' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'shortcut icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192x192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'help', href: '/llms.txt', type: 'text/plain', title: 'LLM Context for AI Search' },
        { rel: 'alternate', href: '/llms-full.txt', type: 'text/plain', title: 'Comprehensive LLM Knowledge Graph' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap' },
      ],
      script: [
        // Cloudflare Turnstile (loads asynchronously only if site key exists, or standard defer)
        { src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit', async: true, defer: true }
      ]
    }
  },

  css: [
    '~/assets/css/main.css'
  ],

  vite: {
    plugins: [tailwindcss() as any],
  },

  runtimeConfig: {
    dbHost: process.env.DB_HOST || '127.0.0.1',
    dbPort: parseInt(process.env.DB_PORT || '3306'),
    dbUser: process.env.DB_USER || 'root',
    dbPassword: process.env.DB_PASSWORD || '',
    dbName: process.env.DB_NAME || 'fabneon_db',
    authSecret: process.env.AUTH_SECRET || 'fabneon-dev-secret',
    sessionExpiryHours: parseInt(process.env.SESSION_EXPIRY_HOURS || '24'),
    smtpHost: process.env.SMTP_HOST || '',
    smtpPort: process.env.SMTP_PORT || '587',
    smtpUser: process.env.SMTP_USER || '',
    smtpPass: process.env.SMTP_PASS || '',
    fromEmail: process.env.FROM_EMAIL || 'contact@fabneon.com',
    adminEmail: process.env.ADMIN_EMAIL || 'contact@fabneon.com',
    turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY || '',
    uploadDir: process.env.UPLOAD_DIR || '',
    public: {
      appUrl: process.env.APP_URL || (process.env.NODE_ENV === 'production' ? 'https://fabneon.com' : 'http://localhost:3000'),
      turnstileSiteKey: process.env.TURNSTILE_SITE_KEY || '',
    }
  },

  nitro: {
    serveStatic: true,
    ignore: ['public/uploads/**']
  },

  imports: {
    dirs: ['composables/**'],
  },

  security: {
    requestSizeLimiter: {
      maxRequestSizeInBytes: 5000000,
      maxUploadFileRequestInBytes: 55000000,
    },
    headers: {
      crossOriginEmbedderPolicy: 'unsafe-none',
      contentSecurityPolicy: {
        'default-src': ["'self'", 'https:', 'data:', "'unsafe-inline'", "'unsafe-eval'"],
        'img-src': ["'self'", 'https:', 'data:', 'blob:'],
        'script-src': ["'self'", 'https:', "'unsafe-inline'", "'unsafe-eval'"],
        'style-src': ["'self'", 'https:', "'unsafe-inline'"],
        'font-src': ["'self'", 'https:', 'data:'],
        'frame-src': ["'self'", 'https://challenges.cloudflare.com', 'https://www.youtube.com', 'https://player.vimeo.com'],
      }
    }
  }
})
