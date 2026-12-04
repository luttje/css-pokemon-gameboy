import { defineConfig } from 'vite'

export default defineConfig({
  base: '/css-pokemon-gameboy/',
  build: {
    outDir: 'dist',
    license: { fileName: 'LICENSES-THIRD-PARTY.md' },
  }
})
