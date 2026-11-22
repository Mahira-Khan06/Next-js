/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // next/image only optimizes images from hosts listed here
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;