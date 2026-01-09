/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images:{
    remotePatterns:[
      {
        protocol:'https',
        hostname: 'moodmart.sky-ddns.kz',
        port:''
      },
      {
        protocol:'https',
        hostname: 'moodmart-bucket.object.pscloud.io',
        port:''
      }
    ]
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate'
          }
        ]
      }
    ]
  }
}

export default nextConfig