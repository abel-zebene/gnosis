import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
// GitHub Pages project site: build with --base=/repo-name/
export default defineConfig({
  base: '/gnosis/',
  plugins: [react(), tailwind()]
})
