import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://zsagerbalazs.com',
  vite: { plugins: [tailwindcss()] },
})
