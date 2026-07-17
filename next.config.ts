import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local, first-party placeholder assets under /public are SVGs;
    // safe to allow since we control their content.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
