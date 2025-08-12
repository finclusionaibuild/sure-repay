/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  transpilePackages: ['@repo/ui', '@repo/core', '@repo/config'],
};

module.exports = nextConfig;