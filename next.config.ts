import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  // Addresses from the old outerversetech.com site, so saved links and search results still land somewhere.
  async redirects() {
    return [
      { source: '/portfolio/:id*', destination: '/projects', permanent: true },
      { source: '/case-studies/:slug*', destination: '/projects', permanent: true },
      { source: '/leadership', destination: '/about', permanent: true },
      { source: '/team', destination: '/about', permanent: true },
      { source: '/blog/:id*', destination: '/', permanent: true },
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
