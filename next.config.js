// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better dev warnings
  reactStrictMode: true,

  // Transpile mongoose for edge compatibility
  experimental: {
    serverComponentsExternalPackages: ['mongoose'],
  },

  // Suppress hydration warnings for browser extensions
  compiler: {
    styledComponents: false,
  },
};

module.exports = nextConfig;
