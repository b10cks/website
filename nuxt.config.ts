import tailwindcss from '@tailwindcss/vite'
import svgLoader from 'vite-svg-loader'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  modules: ['@b10cks/nuxt', '@nuxtjs/i18n', '@nuxt/icon', '@nuxt/image', 'nuxt-schema-org'],

  b10cks: {
    accessToken: process.env.NUXT_B10CKS_ACCESS_TOKEN || process.env.NUXT_B10CKS_API_TOKEN || '',
    apiUrl: process.env.NUXT_B10CKS_API_URL || 'https://api.b10cks.com/api',
    componentsDir: '~/b10cks',
  },

  runtimeConfig: {
    b10cks: {
      accessToken: process.env.NUXT_B10CKS_ACCESS_TOKEN || process.env.NUXT_B10CKS_API_TOKEN || '',
      apiUrl: process.env.NUXT_B10CKS_API_URL || 'https://api.b10cks.com/api',
    },
    cloudfrontDistributionId: process.env.NUXT_CLOUDFRONT_DISTRIBUTION_ID || '',
    cloudfrontWebhookSecret: process.env.NUXT_CLOUDFRONT_WEBHOOK_SECRET || '',
    public: {
      appEnv: process.env.NUXT_PUBLIC_APP_ENV || 'production',
      githubRepo: process.env.NUXT_PUBLIC_GITHUB_REPO || 'b10cks/cms',
      appUrl: process.env.NUXT_PUBLIC_APP_URL || 'https://b10cks.com',
      siteUrl: process.env.NUXT_PUBLIC_APP_URL || 'https://b10cks.com',
      umamiWebsiteId: process.env.NUXT_PUBLIC_UMAMI_WEBSITE_ID,
      umamiScriptUrl: process.env.NUXT_PUBLIC_UMAMI_SCRIPT_URL,
    },
  },

  icon: {
    size: '1rem',
    mode: 'svg',
    collections: ['lucide', 'flag'],
    serverBundle: {
      collections: ['lucide'],
    },
    customCollections: [
      {
        prefix: 'b10cks',
        dir: './app/assets/icons',
      },
    ],
  },

  i18n: {
    defaultLocale: 'en',
    strategy: 'prefix',
    detectBrowserLanguage: {
      useCookie: false,
      redirectOn: 'root',
    },
    locales: [
      { code: 'de', language: 'de-AT', name: 'Deutsch' },
      { code: 'en', language: 'en-US', name: 'English' },
      { code: 'fr', language: 'fr-FR', name: 'Français' },
      { code: 'it', language: 'it-IT', name: 'Italiano' },
      { code: 'es', language: 'es-ES', name: 'Español' },
      { code: 'nl', language: 'nl-NL', name: 'Nederlands' },
      { code: 'pl', language: 'pl-PL', name: 'Polski' },
      { code: 'pt', language: 'pt-PT', name: 'Português' },
    ],
  },

  image: {
    provider: 'ilum',
    providers: {
      ilum: {
        name: 'ilum',
        provider: '~/utils/providers/ilum',
        options: {
          baseURL: process.env.NUXT_ILUM_BASE_URL,
        },
      },
    },
  },

  routeRules: {
    '*': {
      headers: {
        'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'geolocation=(), microphone=()',
        'X-Robots-Tag':
          (process.env.NUXT_PUBLIC_APP_ENV || 'production') === 'staging'
            ? 'noindex, nofollow, noarchive'
            : 'all',
      },
    },
    '/': { headers: { 'Cache-Control': 'max-age=180, s-maxage=604800, public' } },
    '/**': { headers: { 'Cache-Control': 'max-age=180, s-maxage=604800, public' } },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: {
        lang: 'en',
        dir: 'ltr',
      },
      link: [
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '96x96',
          href: '/favicon-96x96.png',
        },
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg',
        },
        {
          rel: 'manifest',
          href: '/site.webmanifest',
        },
      ],
    },
  },

  site: {
    name: 'b10cks CMS',
    url: process.env.NUXT_PUBLIC_APP_URL,
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'b10cks CMS',
      url: process.env.NUXT_PUBLIC_APP_URL,
      logo: '/favicon.svg',
      sameAs: [
        'https://b10cks.com',
        'https://app.b10cks.com',
        'https://github.com/b10cks',
        'https://x.com/b10cks_cms',
        'https://youtube.com/@b10cks_cms',
      ],
    },
    defaults: true,
    minify: true,
  },

  css: ['~/assets/css/main.css'],

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },

  vite: {
    plugins: [
      svgLoader({
        svgoConfig: {
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  inlineStyles: {
                    onlyMatchedOnce: false,
                  },
                  removeViewBox: false,
                  convertShapeToPath: false,
                  mergePaths: false,
                },
              },
            },
            {
              name: 'removeAttrs',
              params: {
                attrs: 'data-name',
              },
            },
            {
              name: 'convertStyleToAttrs',
            },
          ],
        },
      }),
      tailwindcss(),
    ],
  },

  nitro: {
    inlineDynamicImports: true,
    prerender: {
      failOnError: false,
    },
  },
  telemetry: {
    enabled: false,
  },
  experimental: {
    payloadExtraction: true,
  },
  compressPublicAssets: true,
})
