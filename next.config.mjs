/** @type {import('next').NextConfig} */
const nextConfig = {
  generateBuildId: async () => {
    return "build_id";
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload-web.toki.mn",
        pathname: "/**",
      },
    ],
  },
  reactStrictMode: false,
};

export default nextConfig;
