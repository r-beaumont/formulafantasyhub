/** @type {import('next').NextConfig} */
const nextConfig = {
  generateBuildId: async () => `build-${Date.now()}`,
  // lib/season2027.ts reads data/2027 from disk at request time. Vercel only
  // ships files its trace finds, and a runtime fs.readFile is invisible to the
  // tracer, so without this the 2027 JSON is missing in production and every
  // page that reads a season file fails with ENOENT.
  experimental: {
    outputFileTracingIncludes: {
      '/**': ['./data/2027/**/*'],
    },
  },
}
module.exports = nextConfig
