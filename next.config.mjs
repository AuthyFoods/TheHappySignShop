/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allows verification builds in a separate folder without touching a running `next dev` (.next)
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  // One canonical host for SEO: bare domain -> www (301).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "thehappysignshop.in" }],
        destination: "https://www.thehappysignshop.in/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default nextConfig;
