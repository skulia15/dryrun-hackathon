import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  webpack(config, { isServer }) {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@': path.resolve(__dirname, 'src'),
    }

    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        os: false,
        net: false,
        tls: false,
        dns: false,
      }
    }

    config.externals = config.externals || []
    config.externals.push(((context: any, request: any, callback: any) => {
      if (typeof request === 'string' && request.startsWith('@island.is/')) {
        return callback(null, 'commonjs ' + request)
      }
      callback()
    }) as any)

    return config
  },
}

export default nextConfig
