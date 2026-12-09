import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import blogPages from './scripts/blog-pages.mjs'
import localSubmissions from './scripts/local-submissions.mjs'

export default defineConfig({
  plugins: [react(), blogPages(), localSubmissions()],
  server: {
    port: 5173,
  },
})
