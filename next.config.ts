import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Static export: the site deploys to any static host (Cloudflare Pages, like the lab).
  output: 'export',
  images: { unoptimized: true },
  transpilePackages: ['three'],
}

export default nextConfig
