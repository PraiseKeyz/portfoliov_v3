/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Browsers still ask for /favicon.ico on their own; point them at the SVG icon.
    return [{ source: '/favicon.ico', destination: '/icon.svg', permanent: true }]
  },
}

export default nextConfig
