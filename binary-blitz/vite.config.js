// ==============================================
// VITE CONFIGURATION FILE
// ==============================================
// Vite is our build tool - it bundles our React app
// and provides hot module replacement for fast development

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Enable React plugin for JSX transformation
  plugins: [react()],
  
  // Server configuration for development
  server: {
    port: 3000,        // Run on port 3000
    open: true,        // Auto-open browser when starting
    host: true         // Allow external connections (for testing on phone)
  },
  
  // Build configuration for production
  build: {
    outDir: 'dist',           // Output directory
    sourcemap: false,         // Disable sourcemaps for smaller build
    minify: 'terser',         // Use terser for better minification
    target: 'esnext'          // Modern browsers only
  },
  
  // Base URL - change this if deploying to a subdirectory
  base: './'
})
