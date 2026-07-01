import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // Optimize code splitting for better caching
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Separate Three.js into its own chunk for better caching
          if (id.includes('node_modules/three/')) {
            return 'three';
          }
          // Separate large libraries
          if (id.includes('node_modules/recharts/')) {
            return 'recharts';
          }
          // Vendor libraries
          if (id.includes('node_modules/react/') || 
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/react-router-dom/')) {
            return 'vendor';
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000, // Increase limit since three.js is large
  },
})
