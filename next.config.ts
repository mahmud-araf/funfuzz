/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Enable static file serving from public directory
  images: {
    unoptimized: true
  },
  // Ensure static files are copied to the output directory
  experimental: {
    outputFileTracingIncludes: {
      '/**': ['./public/**/*']
    }
  }
}

module.exports = nextConfig 