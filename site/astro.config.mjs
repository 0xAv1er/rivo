import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://hixav1er.github.io',
  base: '/rivo',
  output: 'static',
  integrations: [react()]
})
