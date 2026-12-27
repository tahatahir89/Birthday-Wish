import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel provides this during the build; WhatsApp needs the full image address
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = host ? `https://${host}` : ''

export default defineConfig({
  plugins: [react(), { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('__SITE__', site) }]
})
