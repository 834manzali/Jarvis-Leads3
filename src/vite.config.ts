import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
      '@/components': path.resolve(__dirname, './components'),
      '@/screens': path.resolve(__dirname, './screens'),
      '@/store': path.resolve(__dirname, './store'),
      '@/types': path.resolve(__dirname, './types'),
      '@/styles': path.resolve(__dirname, './styles'),
      '@/api': path.resolve(__dirname, './api'),
    },
  },
  define: {
    'process.env.DISABLE_SUPABASE': '"true"',
    'process.env.FRONTEND_ONLY': '"true"',
    'process.env.NO_SUPABASE': '"true"',
    'process.env.DISABLE_EDGE_FUNCTIONS': '"true"'
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      external: (id) => {
        // Исключаем любые Supabase модули
        return id.includes('supabase') || 
               id.includes('@supabase') ||
               id.includes('edge-functions')
      }
    }
  }
})