/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Pixel art must be served as drawn; the few screenshots are already sized and compressed.
  images: { unoptimized: true },
};

export default nextConfig;
