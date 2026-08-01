/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "standalone",
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable tree-shaking of node_modules in standalone output. The app
  // imports next-auth, bcryptjs, and pg dynamically at runtime which Next.js
  // cannot detect during static analysis.
  outputFileTracingIncludes: {
    "/**": ["./node_modules/next-auth/**/*", "./node_modules/bcryptjs/**/*"],
  },
  // Gacha portraits live under collection/gacha/media and are served through
  // the /gacha/characters/:id/portrait API route. We allow remote patterns in
  // case images are later moved to a CDN / Backblaze B2 bucket (B2_PUBLIC_URL).
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  // JSON APIs are implemented by app/api route handlers, so no rewrites are
  // required by default.
  async headers() {
    return [
      {
        // Baseline security headers for all routes.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
