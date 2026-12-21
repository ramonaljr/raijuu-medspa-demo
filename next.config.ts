import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/medspa-demo",
  images: {
    unoptimized: true,
  },
  redirects: async () => [
    {
      source: "/",
      destination: "/medspa-demo",
      basePath: false,
      permanent: false,
    },
  ],
};

export default nextConfig;
