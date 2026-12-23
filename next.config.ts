import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  images: {
    imageSizes: [32, 48, 64, 96, 128, 192, 256, 288, 320, 352, 384, 448, 512, 576],
    deviceSizes: [640, 704, 768, 832, 960, 1080, 1200, 1280, 1536, 1920, 2048, 2560, 3840],
  },
  allowedDevOrigins: ["a0e4725e715081919835ea27ebf1fecf--3000--preview.chatgpt.site"],
};

export default nextConfig;
