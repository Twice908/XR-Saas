import type { NextConfig } from 'next'

/** Set by the GitHub Pages workflow to "/XR-Saas"; empty for local dev and root-domain hosts. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const nextConfig: NextConfig = {
  // Static export: the site deploys to any static host.
  output: 'export',
  basePath,
  // /labs/ → labs/index.html, which static hosts like GitHub Pages serve without rewrites.
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ['three'],
}

export default nextConfig
