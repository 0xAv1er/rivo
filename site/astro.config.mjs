import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://xav1ersue.github.io',
  base: '/rivo',
  output: 'static',
  integrations: [react()]
})
