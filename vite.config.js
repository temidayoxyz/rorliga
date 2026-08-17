import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/rorliga/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        programme: resolve(__dirname, 'programme.html'),
        about: resolve(__dirname, 'about.html'),
        tickets: resolve(__dirname, 'tickets.html')
      }
    }
  }
})
