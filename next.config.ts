import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpilar three para evitar problemas de ESM en algunos entornos
  transpilePackages: ["three"],
};

export default nextConfig;
