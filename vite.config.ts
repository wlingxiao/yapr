import { fileURLToPath, URL } from 'node:url'
import { execSync } from 'child_process'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import ui from '@nuxt/ui/vite'

const commitHash = execSync('git describe --long --always --dirty --exclude=* --abbrev=8')
  .toString()
  .trim()
process.env.VITE_GIT_COMMIT_HASH = commitHash

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    ui({
      ui: { button: { slots: { base: ['cursor-pointer'] } } },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/api': 'https://yapr.vesta.dpdns.org',
    },
  },
})
