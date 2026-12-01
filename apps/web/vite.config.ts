import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler', {}]],
      },
    }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@siger/ui': path.resolve(__dirname, '../../packages/ui/src'),
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    // IPv4 disebut eksplisit sebab bawaannya mengikat ::1 saja.
    host: '127.0.0.1',
    port: 5181,
  },
  preview: { host: '127.0.0.1', port: 4181 },
  build: {
    rollupOptions: {
      output: {
        // Vendor dipisah per keluarga supaya cache browser bertahan saat kode situs berubah.
        manualChunks(id) {
          const path = id.split(String.fromCharCode(92)).join('/')
          if (!path.includes('/node_modules/')) return undefined
          const has = (...names: string[]) =>
            names.some((n) => path.includes(`/node_modules/${n}/`))
          if (has('react', 'react-dom', 'react-router', 'react-router-dom', 'scheduler'))
            return 'react'
          if (has('motion', 'framer-motion', 'motion-dom', 'motion-utils')) return 'motion'
          if (has('@base-ui', '@floating-ui')) return 'base-ui'
          if (has('react-hook-form', '@hookform', 'zod')) return 'forms'
          return 'vendor'
        },
      },
    },
  },
})
