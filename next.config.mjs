/** @type {import('next').NextConfig} */
const nextConfig = {
  // Page extensions - prioritize JSX over JS
  pageExtensions: ['jsx', 'js', 'tsx', 'ts'],
  
  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  
  // Compiler options
  compiler: {
    // Remove console.log in production
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
