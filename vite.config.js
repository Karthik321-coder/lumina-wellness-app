import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Increase chunk size warning limit (default 500kb)
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Code splitting for better caching
        manualChunks: {
          vendor: ['react', 'react-dom'],
          icons: ['lucide-react'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore']
        }
      }
    },
    // Enable source maps for debugging in production
    sourcemap: false,
    // Minify for production
    minify: 'esbuild'
  },
  // Server configuration
  server: {
    port: 5173,
    strictPort: false,
    open: false
  },
  // Preview server (for testing production build)
  preview: {
    port: 4173
  }
})
