/** @type {import('next').NextConfig} */
// Keep production builds from replacing files used by a running dev server.
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NODE_ENV === 'production' && !process.env.VERCEL ? '.next-prod' : '.next',
  // Temporary: remove this redirect and restore the header link to bring Library back.
  async redirects() { return [{ source: '/library/:path*', destination: '/courses', permanent: false }]; },
};

export default nextConfig;
