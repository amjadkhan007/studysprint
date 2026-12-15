// Tailwind via PostCSS works with both Turbopack (Vercel) and Webpack (local).
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
