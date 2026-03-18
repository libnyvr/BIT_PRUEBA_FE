/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    workerThreads: false,
    cpus: 1
  },
  serverExternalPackages: ['pino', 'pino-pretty'],
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.API_URL_BASE}/:path*`,
      },
    ];
  },
};

export default nextConfig;