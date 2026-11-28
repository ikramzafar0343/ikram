import type { NextConfig } from 'next'

// Static export: the site is plain HTML/CSS/JS and deploys to Vercel or any static host.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  devIndicators: false,
  images: { unoptimized: true },
}

export default nextConfig
