/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The landing page has no server work — no API routes, no server data fetching — so it
  // is exported as plain files. Render serves those from its CDN, which never spins down;
  // a Node service on the free plan sleeps after 15 minutes and cold-starts on the next visit.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
