import type { NextConfig } from "next";

const microfrontendRoutes = [
  { sourceBase: "/admin", destinationBase: "http://localhost:3001/admin" },
  { sourceBase: "/docs", destinationBase: "http://localhost:4200/docs" },
  { sourceBase: "/vue", destinationBase: "http://localhost:3002/vue" },
];

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return microfrontendRoutes.flatMap(({ sourceBase, destinationBase }) => [
      {
        source: sourceBase,
        destination: sourceBase === "/vue" ? `${destinationBase}/` : destinationBase,
      },
      {
        source: `${sourceBase}/`,
        destination: `${destinationBase}/`,
      },
      {
        source: `${sourceBase}/:path*`,
        destination: `${destinationBase}/:path*`,
      },
    ]);
  },
};

export default nextConfig;
