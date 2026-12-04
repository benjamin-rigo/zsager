import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

const devOnlyPages = {
  name: 'dev-only-pages',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return
      injectRoute({ pattern: '/design-system', entrypoint: './src/dev/design-system.astro' })
    },
  },
}

export default defineConfig({
  site: 'https://zsagerbalazs.com',
  integrations: [devOnlyPages],
  vite: { plugins: [tailwindcss()] },
})
