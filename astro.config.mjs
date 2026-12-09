import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

const devOnlyPages = {
  name: 'dev-only-pages',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return
      injectRoute({ pattern: '/design-system', entrypoint: './src/dev/design-system.astro' })
      injectRoute({ pattern: '/release-variant-b', entrypoint: './src/dev/release-variant.astro' })
    },
  },
}

export default defineConfig({
  site: process.env.SITE || 'https://zsagerbalazs.com',
  base: process.env.BASE_PATH || '/',
  integrations: [devOnlyPages],
  vite: { plugins: [tailwindcss()] },
})
