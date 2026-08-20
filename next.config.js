/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: "/litefuse-ops-dashboard",
  assetPrefix: "/litefuse-ops-dashboard/",
};
module.exports = nextConfig;
