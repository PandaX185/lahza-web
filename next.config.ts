import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // In dev, every /api/* request is proxied to the local Go API. In prod,
  // the server-side runtime will use NEXT_PUBLIC_API_BASE_URL (same-origin
  // behind the nginx reverse proxy when unset).
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.API_PROXY_TARGET ?? "http://localhost:8080"}/api/:path*`,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
