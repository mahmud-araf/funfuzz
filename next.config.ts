import { MdOutput } from "react-icons/md"

/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export', //for android app
  output: 'standalone', //for web app
  // Enable static file serving from public directory
  // images: {
  //   unoptimized: true
  // },
  // Ensure static files are copied to the output directory
  outputFileTracingIncludes: {
    '/**': ['./public/**/*']
  }
}

module.exports = nextConfig 