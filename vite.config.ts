import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: '/english-quest-game/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: { enabled: true },
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        id: '/english-quest-game/',
        name: '英语闯关大冒险',
        short_name: '英语闯关',
        description: '面向 1-5 年级小学生的英语学习通关游戏',
        lang: 'zh-CN',
        start_url: '/english-quest-game/',
        scope: '/english-quest-game/',
        display: 'fullscreen',
        orientation: 'any',
        background_color: '#fdf6e3',
        theme_color: '#ff7a59',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      },
    }),
  ],
})
