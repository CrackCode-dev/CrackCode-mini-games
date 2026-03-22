// ==============================================
// POSTCSS CONFIGURATION
// ==============================================
// PostCSS processes our CSS and applies plugins
// We use it with Tailwind CSS and Autoprefixer

export default {
  plugins: {
    // Tailwind CSS - our utility-first CSS framework
    tailwindcss: {},
    
    // Autoprefixer - adds vendor prefixes for browser compatibility
    // Example: transforms 'display: flex' to work in older browsers
    autoprefixer: {},
  },
}
